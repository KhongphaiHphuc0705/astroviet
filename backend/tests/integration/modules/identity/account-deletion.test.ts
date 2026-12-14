import { afterAll, expect, it } from 'vitest';

import { PrismaUserRepository } from '../../../../src/modules/identity/infrastructure/repositories/prisma-user.repository.js';
import { createPrismaClient } from '../../../../src/shared/prisma/create-prisma-client.js';
import { createAccountData, readAccountData } from '../../../fixtures/account-deletion.fixture.js';
import { PrismaTestFactory } from '../../../fixtures/prisma-test.factory.js';

const prisma = createPrismaClient();
const factory = new PrismaTestFactory(prisma);
afterAll(() => prisma.$disconnect());

it('hard-deletes the account data graph on PostgreSQL and leaves the other account intact', async () => {
  const tables = await prisma.$queryRaw<Array<{ qualified: string }>>`
    SELECT table_schema || '.' || table_name AS qualified
    FROM information_schema.columns
    WHERE column_name = 'user_id' AND table_schema IN ('identity', 'astrology', 'content')
    ORDER BY qualified
  `;
  expect(tables.map(({ qualified }) => qualified)).toEqual([
    'astrology.birth_profiles',
    'astrology.charts',
    'identity.refresh_tokens',
    'identity.user_consents',
  ]);
  const userA = await factory.createUser();
  const userB = await factory.createUser();
  const dataA = await createAccountData(prisma, userA.id);
  const dataB = await createAccountData(prisma, userB.id);
  const beforeA = await readAccountData(prisma, dataA);
  const beforeB = await readAccountData(prisma, dataB);
  expect(Object.values(beforeA).map((rows) => rows.length)).toEqual([1, 2, 2, 2, 4, 2, 2, 2, 2, 4]);
  expect(beforeA.birthProfiles.filter((row) => row.deleted_at)).toHaveLength(1);
  expect(beforeA.charts.filter((row) => row.deleted_at)).toHaveLength(1);
  const repository = new PrismaUserRepository(prisma);
  expect(await repository.deleteById(userA.id, 'changed-hash')).toBe(false);
  expect(await readAccountData(prisma, dataA)).toEqual(beforeA);
  expect(await repository.deleteById(userA.id, userA.passwordHash)).toBe(true);
  expect(Object.values(await readAccountData(prisma, dataA)).map((rows) => rows.length)).toEqual(
    Array(10).fill(0),
  );
  expect(await readAccountData(prisma, dataB)).toEqual(beforeB);
});
