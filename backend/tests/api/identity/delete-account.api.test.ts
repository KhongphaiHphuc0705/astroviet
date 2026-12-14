import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { bootstrapApplication } from '../../../src/composition-root.js';
import { ErrorCode } from '../../../src/shared/errors/error-codes.js';
import { prisma } from '../../../src/shared/prisma/prisma-client.js';
import { createAccountData, readAccountData } from '../../fixtures/account-deletion.fixture.js';

const endpoint = '/api/v1/users/me';
const password = 'AccountPassword42';
const ipA = '192.0.2.1';
const ipB = '192.0.2.2';
const birthData = {
  birthDate: '1990-01-01',
  birthTime: { hour: 14, minute: 30, second: 0 },
  isBirthTimeKnown: true,
  placeName: 'Hanoi',
  latitude: 21.0285,
  longitude: 105.8542,
  timezoneId: 'Asia/Ho_Chi_Minh',
};

describe('DELETE /api/v1/users/me', () => {
  let application: Awaited<ReturnType<typeof bootstrapApplication>>;
  let now = 0;

  beforeAll(async () => {
    application = await bootstrapApplication({
      rateLimitEnabled: true,
      rateLimitNow: () => now,
      trustProxy: 'loopback',
    });
  });

  beforeEach(() => {
    now = 0;
    application.rateLimiters.resetAll();
  });

  afterAll(async () => {
    await application?.shutdown();
    await prisma.$disconnect();
  });

  async function createSession() {
    const email = `delete-${crypto.randomUUID()}@example.test`;
    const api = request(application.app);
    await api.post('/api/v1/auth/register').send({ email, password }).expect(201);
    const login = await api.post('/api/v1/auth/login').send({ email, password }).expect(200);
    return {
      email,
      userId: login.body.user.id as string,
      auth: `Bearer ${login.body.accessToken}`,
      refreshToken: login.body.refreshToken as string,
    };
  }

  function deleteAccount(auth: string, candidate: string, ip = ipA) {
    return request(application.app)
      .delete(endpoint)
      .set('Authorization', auth)
      .set('X-Forwarded-For', ip)
      .send({ password: candidate });
  }

  it('requires an authenticated account and validates password input', async () => {
    const api = request(application.app);
    const anonymous = await api.delete(endpoint).send({ password }).expect(401);
    expect(anonymous.body.errorCode).toBe(ErrorCode.UNAUTHORIZED);
    const { auth } = await createSession();
    for (const payload of [
      {},
      { password: 12345678 },
      { password: '' },
      { password: 'ă'.repeat(37) },
    ]) {
      const res = await api.delete(endpoint).set('Authorization', auth).send(payload).expect(400);
      expect(res.body.errorCode).toBe(ErrorCode.MALFORMED_REQUEST);
      expect(res.body.metadata.fieldErrors.password).toHaveLength(1);
    }
  });

  it('preserves data on failed confirmation, then hard-deletes only the confirmed account', async () => {
    const a = await createSession();
    const b = await createSession();
    const aData = await createAccountData(prisma, a.userId);
    const bData = await createAccountData(prisma, b.userId);
    const aBefore = await readAccountData(prisma, aData);
    const bBefore = await readAccountData(prisma, bData);

    const wrong = await deleteAccount(a.auth, 'WrongPassword').expect(403);
    expect(wrong.body.errorCode).toBe(ErrorCode.PASSWORD_CONFIRMATION_FAILED);
    expect(wrong.headers['set-cookie']).toBeUndefined();
    expect(await readAccountData(prisma, aData)).toEqual(aBefore);

    const success = await deleteAccount(a.auth, password).expect(204);
    expect(success.text).toBe('');
    expect(success.headers['set-cookie']).toEqual([
      expect.stringMatching(
        /^refreshToken=; Path=\/api\/v1\/auth; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Strict$/,
      ),
    ]);
    expect(Object.values(await readAccountData(prisma, aData)).map((rows) => rows.length)).toEqual(
      Array(10).fill(0),
    );
    expect(await readAccountData(prisma, bData)).toEqual(bBefore);

    const api = request(application.app);
    const refresh = await api
      .post('/api/v1/auth/refresh')
      .send({ refreshToken: a.refreshToken })
      .expect(401);
    expect(refresh.body.errorCode).toBe(ErrorCode.UNAUTHORIZED);
    const natal = { birthData, houseSystem: 'Placidus', includeOptionalPoints: [] };
    const staleRequests = [
      api.get('/api/v1/birth-profiles'),
      api.post('/api/v1/birth-profiles').send({
        label: 'Fixture',
        birthDate: birthData.birthDate,
        birthTime: '14:30:00',
        isBirthTimeKnown: true,
        birthLocation: {
          placeName: birthData.placeName,
          latitude: birthData.latitude,
          longitude: birthData.longitude,
          historicalTimezoneId: birthData.timezoneId,
        },
      }),
      api.post('/api/v1/charts/natal?save=false').send(natal),
      api.post('/api/v1/charts/natal?save=true').send(natal),
    ];
    for (const stale of staleRequests) {
      const res = await stale.set('Authorization', a.auth).expect(401);
      expect(res.body.errorCode).toBe(ErrorCode.UNAUTHORIZED);
    }
    await api.post('/api/v1/charts/natal?save=false').send(natal).expect(200);
    await api.get('/api/v1/birth-profiles').set('Authorization', b.auth).expect(200);
    const registered = await api
      .post('/api/v1/auth/register')
      .send({ email: a.email, password })
      .expect(201);
    expect(registered.body.user.id).not.toBe(a.userId);
    await api.get('/api/v1/birth-profiles').set('Authorization', a.auth).expect(401);
  });

  it('allows only one of two concurrent confirmations to delete the account', async () => {
    const { auth, userId } = await createSession();
    const responses = await Promise.all([
      deleteAccount(auth, password),
      deleteAccount(auth, password),
    ]);
    expect(responses.map(({ status }) => status).sort()).toEqual([204, 401]);
    expect(await prisma.user.count({ where: { id: userId } })).toBe(0);
    expect(await prisma.refreshToken.count({ where: { user_id: userId } })).toBe(0);
  });

  it('limits authenticated attempts independently by IP and user and resets after 15 minutes', async () => {
    const a = await createSession();
    const b = await createSession();
    for (let attempt = 0; attempt < 5; attempt++) {
      await deleteAccount(a.auth, 'IncorrectPassword').expect(403);
    }
    for (const [auth, ip] of [
      [a.auth, ipB],
      [b.auth, ipA],
    ] as const) {
      const limited = await deleteAccount(auth, password, ip).expect(429);
      expect(limited.body.errorCode).toBe(ErrorCode.RATE_LIMIT_EXCEEDED);
      expect(limited.headers['retry-after']).toBe('900');
    }
    await deleteAccount(b.auth, password, ipB).expect(204);
    now += 15 * 60 * 1000;
    await deleteAccount(a.auth, password).expect(204);
  });
});
