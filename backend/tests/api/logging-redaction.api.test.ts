import { randomUUID } from 'node:crypto';

import { Router } from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createApp } from '../../src/app.js';
import { bootstrapApplication } from '../../src/composition-root.js';
import { env } from '../../src/config/env.config.js';
import { setRefreshCookie } from '../../src/shared/cookies/refresh-cookie.util.js';
import { BadRequestError } from '../../src/shared/errors/app-error.js';
import { ErrorCode } from '../../src/shared/errors/error-codes.js';
import { asyncHandler } from '../../src/shared/express/async-handler.js';
import { PinoLogger } from '../../src/shared/logger/pino.logger.js';
import { Prisma } from '../../src/shared/prisma/generated/client.js';
import { prisma } from '../../src/shared/prisma/prisma-client.js';

function captureLogs() {
  const chunks: string[] = [];
  const logger = new PinoLogger('redaction-test', { write: (line) => chunks.push(line) });
  logger.getPinoLogger().level = 'info';
  return { logger, output: () => chunks.join('') };
}

function expectNoSecrets(output: string, secrets: string[]) {
  expect(secrets.filter((secret) => output.includes(secret))).toEqual([]);
}

describe('HTTP log redaction', () => {
  it('keeps request correlation and status while omitting headers, query values and error data', async () => {
    const secrets = {
      accessToken: 'fake-access-marker',
      refreshToken: 'fake-refresh-marker',
      password: 'fake-password-marker',
      fullName: 'fake-name-marker',
      email: 'fake-email-marker@example.test',
      placeName: 'fake-place-marker',
      birthDate: '1982-07-23',
      birthTime: '12:43:57',
    };
    const logs = captureLogs();
    const router = Router();
    router.post('/test-cookie', (_req, res) => {
      setRefreshCookie(res, secrets.refreshToken, env);
      res.sendStatus(204);
    });
    router.get('/api/v1/locations/search', (_req, res) => res.json([]));
    router.post('/test-invalid', (req) => {
      throw new BadRequestError(ErrorCode.MALFORMED_REQUEST, req.body.fullName, req.body);
    });
    router.post('/test-error', (req) => {
      throw new Error(req.body.email, { cause: new Error(req.body.placeName) });
    });
    const app = createApp(env, logs.logger, [router]);

    await request(app)
      .post('/test-cookie')
      .set('X-Request-ID', 'cookie-probe')
      .set('Authorization', `Bearer ${secrets.accessToken}`)
      .set('Cookie', `refreshToken=${secrets.refreshToken}`)
      .send(secrets)
      .expect(204)
      .expect('Set-Cookie', /fake-refresh-marker/);
    await request(app)
      .get('/api/v1/locations/search')
      .query({ q: secrets.placeName, date: secrets.birthDate })
      .expect(200);
    await request(app).post('/test-invalid').send(secrets).expect(400);
    await request(app).post('/test-error').send(secrets).expect(500);

    const output = logs.output();
    expectNoSecrets(output, Object.values(secrets));
    expect(output).toContain('cookie-probe');
    expect(output).toContain('"url":"/api/v1/locations/search"');
    expect(output).toContain('"statusCode":500');
    expect(output).toContain('"errorCode":"MALFORMED_REQUEST"');
    expect(output).toContain('"errorCode":"INTERNAL_SERVER_ERROR"');
    expect(output).toContain('"stackFrames":[');
  });

  it('logs resolved client IP from req.ip according to TRUST_PROXY setting', async () => {
    const proxyLogs = captureLogs();
    const directLogs = captureLogs();
    const router = Router().get('/ping', (_req, res) => res.json({ ok: true }));

    const behindProxyApp = createApp({ ...env, TRUST_PROXY: 1 }, proxyLogs.logger, [router]);
    const directApp = createApp({ ...env, TRUST_PROXY: false }, directLogs.logger, [router]);

    await request(behindProxyApp).get('/ping').set('X-Forwarded-For', '203.0.113.42').expect(200);
    await request(directApp).get('/ping').set('X-Forwarded-For', '203.0.113.42').expect(200);

    expect(proxyLogs.output()).toContain('"remoteAddress":"203.0.113.42"');
    expect(directLogs.output()).not.toContain('203.0.113.42');
  });
});

describe('Application log redaction with PostgreSQL', () => {
  it('protects auth and birth data across real routes and a Prisma constraint error', async () => {
    const logs = captureLogs();
    const { app, shutdown } = await bootstrapApplication({
      logger: logs.logger,
      locationSearchProvider: { search: async () => [] },
    });
    const email = `redaction-${randomUUID()}@example.test`;
    const password = 'FakePrivatePassword274!';
    const fullName = 'Fake Private Birth Name';
    const placeName = 'Fake Private Birth Place';
    const birthDate = '1982-07-23';
    const birthTime = '12:43:57';
    const query = 'FakePrivateSearchValue';
    const duplicateId = randomUUID();
    const prismaLogs = captureLogs();
    let constraintCode: string | undefined;
    const prismaProbe = Router().get(
      '/test-prisma-error',
      asyncHandler(async () => {
        try {
          await prisma.user.create({
            data: { id: duplicateId, email, password_hash: 'fake-probe-hash' },
          });
          throw new Error('Expected a unique constraint error');
        } catch (error) {
          if (error instanceof Prisma.PrismaClientKnownRequestError) {
            constraintCode = error.code;
          }
          throw error;
        }
      }),
    );

    try {
      const auth = '/api/v1/auth';
      await request(app).post(`${auth}/register`).send({ email, password }).expect(201);
      const login = await request(app).post(`${auth}/login`).send({ email, password }).expect(200);
      const loginCookie = (login.get('Set-Cookie') ?? [])[0]!.split(';')[0]!;
      const refresh = await request(app)
        .post(`${auth}/refresh`)
        .set('Cookie', loginCookie)
        .send({})
        .expect(200);
      const refreshCookie = (refresh.get('Set-Cookie') ?? [])[0]!.split(';')[0]!;
      const authorization = `Bearer ${refresh.body.accessToken}`;
      await request(app)
        .get('/api/v1/locations/search')
        .query({ q: query, date: birthDate })
        .expect(200);
      await request(app)
        .get('/api/v1/locations/search')
        .query({ q: query, date: 'invalid-date' })
        .expect(400);
      const profile = await request(app)
        .post('/api/v1/birth-profiles')
        .set('Authorization', authorization)
        .send({
          label: 'Test profile',
          fullName,
          birthDate,
          birthTime,
          isBirthTimeKnown: true,
          birthLocation: {
            placeName,
            latitude: 21.0285,
            longitude: 105.8542,
            historicalTimezoneId: 'Asia/Ho_Chi_Minh',
          },
        })
        .expect(201);
      await request(app)
        .post('/api/v1/charts/natal?save=true')
        .set('Authorization', authorization)
        .send({ birthProfileId: profile.body.id, houseSystem: 'WholeSign' })
        .expect(201);

      await request(createApp(env, prismaLogs.logger, [prismaProbe]))
        .get('/test-prisma-error')
        .expect(500);
      expect(constraintCode).toBe('P2002');
      expect(prismaLogs.output()).toContain('"errorCode":"INTERNAL_SERVER_ERROR"');
      expect(prismaLogs.output()).toContain('"code":"P2002"');
      expect(prismaLogs.output()).toContain('"stackFrames":[');
      expect(logs.output()).toContain('"statusCode":201');
      expect(logs.output()).toContain('"statusCode":200');
      expectNoSecrets(logs.output() + prismaLogs.output(), [
        email,
        password,
        fullName,
        placeName,
        birthDate,
        birthTime,
        query,
        login.body.accessToken,
        refresh.body.accessToken,
        loginCookie.slice('refreshToken='.length),
        refreshCookie.slice('refreshToken='.length),
        duplicateId,
        'fake-probe-hash',
      ]);
    } finally {
      try {
        await prisma.user.deleteMany({ where: { email } });
      } finally {
        await shutdown();
        await prisma.$disconnect();
      }
    }
  }, 30_000);
});
