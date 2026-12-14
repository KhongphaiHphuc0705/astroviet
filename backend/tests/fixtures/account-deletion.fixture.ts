import { Prisma, PrismaClient } from '../../src/shared/prisma/generated/client.js';

import { PrismaTestFactory } from './prisma-test.factory.js';

export async function createAccountData(prisma: PrismaClient, userId: string) {
  const factory = new PrismaTestFactory(prisma);
  const token = await factory.createRefreshToken(userId);
  await factory.createRefreshToken(userId, { revokedAt: new Date(), replacedByTokenId: token.id });
  const chartIds: string[] = [];

  for (const deleted_at of [null, new Date()]) {
    const profile = await factory.createBirthProfile(userId, { deleted_at });
    const chart = await prisma.chart.create({
      data: {
        user_id: userId,
        birth_profile_id: profile.id,
        chart_type: 'Natal',
        house_system: 'Placidus',
        is_house_data_available: true,
        engine_version: 'fixture',
        snapshot_birth_date: profile.birth_date,
        snapshot_birth_time: profile.birth_time,
        snapshot_is_birth_time_known: true,
        snapshot_place_name: profile.place_name,
        snapshot_latitude: profile.latitude,
        snapshot_longitude: profile.longitude,
        snapshot_timezone_id: profile.historical_timezone_id,
        deleted_at,
      },
    });
    chartIds.push(chart.id);
    const chart_id = chart.id;
    await prisma.chartHouse.create({
      data: { chart_id, number: 1, cusp_degree: 0, sign_on_cusp: 'Aries' },
    });
    const planets = await Promise.all(
      ['Moon', 'Sun'].map((name) =>
        prisma.chartPlanet.create({
          data: {
            chart_id,
            name,
            category: 'Personal',
            longitude: 0,
            speed: 1,
            is_retrograde: false,
            sign: 'Aries',
            degree_in_sign: 0,
            house_number: 1,
          },
        }),
      ),
    );
    await prisma.chartAngle.create({
      data: { chart_id, type: 'Ascendant', longitude: 0, sign: 'Aries', degree_in_sign: 0 },
    });
    await prisma.chartAspect.create({
      data: {
        chart_id,
        planet_a: 'Moon',
        planet_b: 'Sun',
        aspect_type: 'Conjunction',
        exact_angle: 0,
        orb: 0,
        is_applying: false,
        nature: 'Neutral',
      },
    });
    const pattern = await prisma.chartPattern.create({
      data: { chart_id, pattern_type: 'Stellium' },
    });
    await prisma.chartPatternPlanet.createMany({
      data: planets.map(({ id }) => ({ pattern_id: pattern.id, planet_id: id })),
    });
  }

  const patterns = await prisma.chartPattern.findMany({ where: { chart_id: { in: chartIds } } });
  const planets = await prisma.chartPlanet.findMany({ where: { chart_id: { in: chartIds } } });
  return {
    userId,
    chartIds,
    patternIds: patterns.map(({ id }) => id),
    planetIds: planets.map(({ id }) => id),
  };
}

export async function readAccountData(
  prisma: PrismaClient | Prisma.TransactionClient,
  data: Awaited<ReturnType<typeof createAccountData>>,
) {
  const { userId, chartIds, patternIds, planetIds } = data;
  const chartFilter = { chart_id: { in: chartIds } };
  const byId = { orderBy: { id: 'asc' as const } };
  return {
    users: await prisma.user.findMany({ where: { id: userId }, ...byId }),
    refreshTokens: await prisma.refreshToken.findMany({ where: { user_id: userId }, ...byId }),
    birthProfiles: await prisma.birthProfile.findMany({ where: { user_id: userId }, ...byId }),
    charts: await prisma.chart.findMany({ where: { user_id: userId }, ...byId }),
    planets: await prisma.chartPlanet.findMany({ where: chartFilter, ...byId }),
    houses: await prisma.chartHouse.findMany({ where: chartFilter, ...byId }),
    angles: await prisma.chartAngle.findMany({ where: chartFilter, ...byId }),
    aspects: await prisma.chartAspect.findMany({ where: chartFilter, ...byId }),
    patterns: await prisma.chartPattern.findMany({ where: chartFilter, ...byId }),
    patternPlanets: await prisma.chartPatternPlanet.findMany({
      where: { OR: [{ pattern_id: { in: patternIds } }, { planet_id: { in: planetIds } }] },
      orderBy: [{ pattern_id: 'asc' }, { planet_id: 'asc' }],
    }),
  };
}
