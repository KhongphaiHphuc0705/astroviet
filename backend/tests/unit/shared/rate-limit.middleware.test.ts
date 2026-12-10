import { Request, Response } from 'express';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { TooManyRequestsError } from '../../../src/shared/errors/app-error.js';
import { ErrorCode } from '../../../src/shared/errors/error-codes.js';
import {
  createAppRateLimiters,
  createRateLimitMiddleware,
} from '../../../src/shared/middlewares/rate-limit.middleware.js';

function createMockReq(overrides: Partial<Request> = {}): Request {
  return {
    ip: '127.0.0.1',
    body: {},
    socket: { remoteAddress: '127.0.0.1' },
    ...overrides,
  } as unknown as Request;
}

function createMockRes() {
  const headers: Record<string, string> = {};
  const res = {
    setHeader: vi.fn((key: string, value: string) => {
      headers[key.toLowerCase()] = value;
    }),
  } as unknown as Response;
  return { res, headers };
}

describe('createRateLimitMiddleware', () => {
  let currentTime: number;

  beforeEach(() => {
    currentTime = 1_700_000_000_000;
  });

  it('allows requests up to maxRequests and returns 429 with Retry-After when exceeded', () => {
    const limiter = createRateLimitMiddleware({
      name: 'test-limiter',
      windowMs: 60_000,
      maxRequests: 3,
      now: () => currentTime,
    });

    const req = createMockReq({ ip: '10.0.0.1' });

    for (let i = 0; i < 3; i++) {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(req, res, next);
      expect(next).toHaveBeenCalledWith();
    }

    // 4th request within window must fail with TooManyRequestsError + Retry-After
    const { res, headers } = createMockRes();
    const next = vi.fn();
    limiter(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    const err = next.mock.calls[0]?.[0];
    expect(err).toBeInstanceOf(TooManyRequestsError);
    expect((err as TooManyRequestsError).statusCode).toBe(429);
    expect((err as TooManyRequestsError).errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
    expect((err as TooManyRequestsError).retryAfterSeconds).toBe(60);
    expect(headers['retry-after']).toBe('60');
  });

  it('allows requests again after the window expires', () => {
    const limiter = createRateLimitMiddleware({
      name: 'window-reset',
      windowMs: 10_000,
      maxRequests: 2,
      now: () => currentTime,
    });

    const req = createMockReq({ ip: '10.0.0.2' });

    for (let i = 0; i < 2; i++) {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(req, res, next);
      expect(next).toHaveBeenCalledWith();
    }

    // Blocked at +5s with Retry-After: 5
    currentTime += 5_000;
    {
      const { res, headers } = createMockRes();
      const next = vi.fn();
      limiter(req, res, next);
      expect(next.mock.calls[0]?.[0]).toBeInstanceOf(TooManyRequestsError);
      expect(headers['retry-after']).toBe('5');
    }

    // Window expires at +10s -> allowed again
    currentTime += 5_000;
    {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(req, res, next);
      expect(next).toHaveBeenCalledWith();
    }
  });

  it('isolates quotas across different IPs', () => {
    const limiter = createRateLimitMiddleware({
      name: 'ip-isolation',
      windowMs: 60_000,
      maxRequests: 2,
      now: () => currentTime,
    });

    const reqA = createMockReq({ ip: '198.51.100.1' });
    const reqB = createMockReq({ ip: '198.51.100.2' });

    for (let i = 0; i < 2; i++) {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(reqA, res, next);
      expect(next).toHaveBeenCalledWith();
    }

    // IP A is now blocked
    {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(reqA, res, next);
      expect(next.mock.calls[0]?.[0]).toBeInstanceOf(TooManyRequestsError);
    }

    // IP B still has full quota
    {
      const { res } = createMockRes();
      const next = vi.fn();
      limiter(reqB, res, next);
      expect(next).toHaveBeenCalledWith();
    }
  });

  it('enforces both IP and normalized email keys on login limiter', () => {
    const limiters = createAppRateLimiters({ now: () => currentTime });

    // 10 attempts targeting the same email from 10 DIFFERENT IPs
    for (let i = 0; i < 10; i++) {
      const req = createMockReq({
        ip: `203.0.113.${i + 1}`,
        body: { email: i % 2 === 0 ? '  Victim@Example.COM ' : 'victim@example.com' },
      });
      const { res } = createMockRes();
      const next = vi.fn();
      limiters.login(req, res, next);
      expect(next).toHaveBeenCalledWith();
    }

    // 11th attempt from yet another IP for the same email is blocked by the email bucket
    {
      const req = createMockReq({
        ip: '203.0.113.99',
        body: { email: 'VICTIM@example.com' },
      });
      const { res, headers } = createMockRes();
      const next = vi.fn();
      limiters.login(req, res, next);
      expect(next.mock.calls[0]?.[0]).toBeInstanceOf(TooManyRequestsError);
      expect(headers['retry-after']).toBe('900');
    }

    // A different email from that fresh IP is still allowed
    {
      const req = createMockReq({
        ip: '203.0.113.99',
        body: { email: 'other@example.com' },
      });
      const { res } = createMockRes();
      const next = vi.fn();
      limiters.login(req, res, next);
      expect(next).toHaveBeenCalledWith();
    }
  });

  it('evicts oldest keys when maxKeys cap is reached', () => {
    const limiter = createRateLimitMiddleware({
      name: 'bounded',
      windowMs: 60_000,
      maxRequests: 1,
      maxKeys: 2,
      now: () => currentTime,
    });

    const req1 = createMockReq({ ip: '10.0.0.1' });
    const req2 = createMockReq({ ip: '10.0.0.2' });
    const req3 = createMockReq({ ip: '10.0.0.3' });

    limiter(req1, createMockRes().res, vi.fn());
    limiter(req2, createMockRes().res, vi.fn());
    // Inserting req3 evicts oldest (req1)
    limiter(req3, createMockRes().res, vi.fn());

    // req1 was evicted so it can pass again
    const next1 = vi.fn();
    limiter(req1, createMockRes().res, next1);
    expect(next1).toHaveBeenCalledWith();
  });

  it('is a no-op when enabled is false', () => {
    const limiter = createRateLimitMiddleware({
      name: 'disabled',
      windowMs: 60_000,
      maxRequests: 1,
      enabled: false,
      now: () => currentTime,
    });

    const req = createMockReq({ ip: '10.0.0.1' });
    for (let i = 0; i < 5; i++) {
      const next = vi.fn();
      limiter(req, createMockRes().res, next);
      expect(next).toHaveBeenCalledWith();
    }
  });
});
