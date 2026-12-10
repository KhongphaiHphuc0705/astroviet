import { Express } from 'express';
import request from 'supertest';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

import { bootstrapApplication } from '../../src/composition-root.js';
import { ILocationSearchProvider } from '../../src/modules/birth-profile/domain/ports/location-search-provider.port.js';
import { ErrorCode } from '../../src/shared/errors/error-codes.js';

describe('Rate Limiting (S6.1.9) & Trust Proxy (S6.1.10) — API Integration', () => {
  let currentTime: number;
  let shutdownFn: (() => Promise<void>) | undefined;

  const mockLocationProvider: ILocationSearchProvider = {
    search: vi.fn().mockResolvedValue([
      {
        placeName: 'Hanoi, Vietnam',
        latitude: 21.0285,
        longitude: 105.8542,
        historicalTimezoneId: 'Asia/Ho_Chi_Minh',
      },
    ]),
  };

  beforeEach(() => {
    currentTime = 1_700_000_000_000;
    shutdownFn = undefined;
  });

  afterEach(async () => {
    if (shutdownFn) {
      await shutdownFn();
    }
  });

  async function buildApp(trustProxy: boolean | number | string = false): Promise<Express> {
    const result = await bootstrapApplication({
      locationSearchProvider: mockLocationProvider,
      trustProxy,
      rateLimitEnabled: true,
      rateLimitNow: () => currentTime,
    });
    shutdownFn = result.shutdown;
    return result.app;
  }

  it('enforces 5 req/hour on POST /api/v1/auth/register and returns 429 ProblemDetails + Retry-After', async () => {
    const app = await buildApp(false);

    // Send 5 invalid-body requests (400) so no DB writes occur while still counting toward rate limit
    for (let i = 0; i < 5; i++) {
      const res = await request(app).post('/api/v1/auth/register').send({ email: 'bad' });
      expect(res.status).toBe(400);
    }

    const blocked = await request(app).post('/api/v1/auth/register').send({ email: 'bad' });
    expect(blocked.status).toBe(429);
    expect(blocked.headers['content-type']).toContain('application/problem+json');
    expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);
    expect(blocked.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect(blocked.body.status).toBe(429);

    // Advance clock past 1 hour -> allowed again
    currentTime += 60 * 60 * 1000 + 1;
    const recovered = await request(app).post('/api/v1/auth/register').send({ email: 'bad' });
    expect(recovered.status).toBe(400);
  });

  it('enforces 10 req/15min on POST /api/v1/auth/login (IP and email)', async () => {
    const app = await buildApp(1);

    // 10 attempts targeting the same email from 10 distinct proxied IPs
    for (let i = 0; i < 10; i++) {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .set('X-Forwarded-For', `198.51.100.${i + 1}`)
        .send({ email: 'Target@Example.com', password: '' });
      expect(res.status).toBe(400);
    }

    // 11th attempt for same email from a brand-new IP is blocked by email bucket
    const blockedByEmail = await request(app)
      .post('/api/v1/auth/login')
      .set('X-Forwarded-For', '198.51.100.200')
      .send({ email: '  target@example.com ', password: '' });
    expect(blockedByEmail.status).toBe(429);
    expect(blockedByEmail.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect(Number(blockedByEmail.headers['retry-after'])).toBe(900);
  });

  it('enforces 60 req/15min on POST /api/v1/auth/refresh', async () => {
    const app = await buildApp(false);

    for (let i = 0; i < 60; i++) {
      const res = await request(app).post('/api/v1/auth/refresh').send({});
      expect(res.status).toBe(400);
    }

    const blocked = await request(app).post('/api/v1/auth/refresh').send({});
    expect(blocked.status).toBe(429);
    expect(blocked.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);
  });

  it('enforces 30 req/min on POST /api/v1/charts/natal', async () => {
    const app = await buildApp(false);

    for (let i = 0; i < 30; i++) {
      const res = await request(app).post('/api/v1/charts/natal').send({});
      expect(res.status).toBe(400);
    }

    const blocked = await request(app).post('/api/v1/charts/natal').send({});
    expect(blocked.status).toBe(429);
    expect(blocked.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);
  });

  it('enforces 30 req/min on GET /api/v1/locations/search', async () => {
    const app = await buildApp(false);

    for (let i = 0; i < 30; i++) {
      const res = await request(app).get('/api/v1/locations/search?q=Hanoi&date=2000-01-01');
      expect(res.status).toBe(200);
    }

    const blocked = await request(app).get('/api/v1/locations/search?q=Hanoi&date=2000-01-01');
    expect(blocked.status).toBe(429);
    expect(blocked.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect(Number(blocked.headers['retry-after'])).toBeGreaterThan(0);
  });

  it('does NOT rate limit /live or /ready health endpoints', async () => {
    const app = await buildApp(false);

    for (let i = 0; i < 70; i++) {
      const liveRes = await request(app).get('/live');
      expect(liveRes.status).toBe(200);
    }
  });

  it('S6.1.10: ignores forged X-Forwarded-For headers when trust proxy is disabled (false)', async () => {
    const app = await buildApp(false);

    // Attacker rotates spoofed X-Forwarded-For on every request to try bypassing 5 req/hour register limit
    for (let i = 0; i < 5; i++) {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .set('X-Forwarded-For', `203.0.113.${i + 1}`)
        .send({ email: 'bad' });
      expect(res.status).toBe(400);
    }

    // 6th request with yet another spoofed XFF MUST STILL be blocked because trust proxy is false
    const spoofedAttempt = await request(app)
      .post('/api/v1/auth/register')
      .set('X-Forwarded-For', '203.0.113.99')
      .send({ email: 'bad' });
    expect(spoofedAttempt.status).toBe(429);
    expect(spoofedAttempt.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
  });

  it('S6.1.10: respects X-Forwarded-For client IP isolation when trust proxy is enabled (1)', async () => {
    const app = await buildApp(1);

    // Client A exhausts register quota (5 requests)
    for (let i = 0; i < 5; i++) {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .set('X-Forwarded-For', '203.0.113.10')
        .send({ email: 'bad' });
      expect(res.status).toBe(400);
    }

    const clientABlocked = await request(app)
      .post('/api/v1/auth/register')
      .set('X-Forwarded-For', '203.0.113.10')
      .send({ email: 'bad' });
    expect(clientABlocked.status).toBe(429);

    // Client B behind the same proxy still has its own independent quota
    const clientBAllowed = await request(app)
      .post('/api/v1/auth/register')
      .set('X-Forwarded-For', '203.0.113.11')
      .send({ email: 'bad' });
    expect(clientBAllowed.status).toBe(400);
  });
});
