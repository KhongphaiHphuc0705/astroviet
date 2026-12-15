import { Router } from 'express';
import SwissEph from 'swisseph-wasm';

import { createApp } from './app.js';
import { AppConfig, env, Environment, TrustProxyValue } from './config/env.config.js';
import { createDocsRoutes } from './docs/docs.routes.js';
import { HealthController, HealthService, createHealthRoutes } from './health/index.js';
import { CreateBirthProfileUseCase } from './modules/birth-profile/application/use-cases/create-birth-profile.usecase.js';
import { DeleteBirthProfileUseCase } from './modules/birth-profile/application/use-cases/delete-birth-profile.usecase.js';
import { GetBirthProfileUseCase } from './modules/birth-profile/application/use-cases/get-birth-profile.usecase.js';
import { ListBirthProfilesUseCase } from './modules/birth-profile/application/use-cases/list-birth-profiles.usecase.js';
import { SearchBirthLocationsUseCase } from './modules/birth-profile/application/use-cases/search-birth-locations.usecase.js';
import { UpdateBirthProfileUseCase } from './modules/birth-profile/application/use-cases/update-birth-profile.usecase.js';
import { ILocationSearchProvider } from './modules/birth-profile/domain/ports/location-search-provider.port.js';
import { GetBirthProfileSnapshotUseCase } from './modules/birth-profile/index.js';
import { GeoTzTimezoneAdapter } from './modules/birth-profile/infrastructure/adapters/geo-tz-timezone.adapter.js';
import { GeoNamesLocationSearchAdapter } from './modules/birth-profile/infrastructure/adapters/geonames-location-search.adapter.js';
import { PrismaBirthProfileRepository } from './modules/birth-profile/infrastructure/repositories/prisma-birth-profile.repository.js';
import {
  BirthProfileController,
  LocationSearchController,
  createBirthProfileRoutes,
  createLocationRoutes,
} from './modules/birth-profile/presentation/index.js';
import { InterpretationLookupService } from './modules/chart/application/services/interpretation-lookup.service.js';
import { ChartBuilder } from './modules/chart/domain/engine/chart-builder.js';
import {
  CreateNatalChartUseCase,
  DeleteChartUseCase,
  GetChartUseCase,
  ListChartsUseCase,
} from './modules/chart/index.js';
import { initializeEphemerisProvider } from './modules/chart/infrastructure/adapters/initialize-ephemeris-provider.js';
import { SwissEphemerisAdapter } from './modules/chart/infrastructure/adapters/swiss-ephemeris.adapter.js';
import { PrismaChartRepository } from './modules/chart/infrastructure/repositories/prisma-chart.repository.js';
import { PrismaInterpretationContentProvider } from './modules/chart/infrastructure/repositories/prisma-interpretation-content.provider.js';
import { ChartController } from './modules/chart/presentation/controllers/chart.controller.js';
import { createChartRoutes } from './modules/chart/presentation/routes/chart.routes.js';
import { DeleteAccountUseCase } from './modules/identity/application/use-cases/delete-account.usecase.js';
import { LoginUserUseCase } from './modules/identity/application/use-cases/login-user.usecase.js';
import { LogoutUserUseCase } from './modules/identity/application/use-cases/logout-user.usecase.js';
import { RefreshTokenUseCase } from './modules/identity/application/use-cases/refresh-token.usecase.js';
import { RegisterUserUseCase } from './modules/identity/application/use-cases/register-user.usecase.js';
import { BcryptPasswordHasherAdapter } from './modules/identity/infrastructure/adapters/bcrypt-password-hasher.adapter.js';
import { ConsoleEmailVerificationAdapter } from './modules/identity/infrastructure/adapters/console-email-verification.adapter.js';
import { JwtTokenAdapter } from './modules/identity/infrastructure/adapters/jwt-token.adapter.js';
import { PrismaRefreshTokenRepository } from './modules/identity/infrastructure/repositories/prisma-refresh-token.repository.js';
import { PrismaUserRepository } from './modules/identity/infrastructure/repositories/prisma-user.repository.js';
import { AuthController } from './modules/identity/presentation/controllers/auth.controller.js';
import { UserController } from './modules/identity/presentation/controllers/user.controller.js';
import { createAuthRoutes } from './modules/identity/presentation/routes/auth.routes.js';
import { createUserRoutes } from './modules/identity/presentation/routes/user.routes.js';
import { asyncHandler } from './shared/express/async-handler.js';
import { defaultLogger, PinoLogger } from './shared/logger/pino.logger.js';
import { authMiddleware } from './shared/middlewares/auth.middleware.js';
import { createAppRateLimiters } from './shared/middlewares/rate-limit.middleware.js';
import { prisma } from './shared/prisma/prisma-client.js';

export interface AppOverrides {
  logger?: PinoLogger;
  locationSearchProvider?: ILocationSearchProvider;
  trustProxy?: TrustProxyValue;
  rateLimitEnabled?: boolean;
  rateLimitNow?: () => number;
  registrationConsentPreview?: boolean;
}

export async function bootstrapApplication(overrides?: AppOverrides) {
  const config: AppConfig = {
    ...env,
    ...(overrides?.trustProxy !== undefined && { TRUST_PROXY: overrides.trustProxy }),
    ...(overrides?.rateLimitEnabled !== undefined && {
      RATE_LIMIT_ENABLED: overrides.rateLimitEnabled,
    }),
  };
  const logger = overrides?.logger ?? defaultLogger;

  // --- Services ---
  const healthService = new HealthService(prisma, config, logger);

  // --- Controllers ---
  const healthController = new HealthController(healthService);

  // --- Identity Module ---
  const userRepository = new PrismaUserRepository(prisma);
  const refreshTokenRepository = new PrismaRefreshTokenRepository(prisma);
  const passwordHasher = new BcryptPasswordHasherAdapter();
  const emailVerificationService =
    config.NODE_ENV === Environment.PRODUCTION
      ? { sendVerification: async () => {} }
      : new ConsoleEmailVerificationAdapter(logger);
  const tokenProvider = new JwtTokenAdapter({
    accessSecret: config.JWT_ACCESS_SECRET,
    refreshSecret: config.JWT_REFRESH_SECRET,
    accessExpiryMinutes: config.JWT_ACCESS_EXPIRY_MINUTES,
    refreshExpiryDays: config.JWT_REFRESH_EXPIRY_DAYS,
  });
  const authenticate = asyncHandler(
    authMiddleware(tokenProvider, (id) => userRepository.existsActiveById(id)),
  );
  const userController = new UserController(
    new DeleteAccountUseCase(userRepository, passwordHasher),
    config,
  );

  const requestedConsentPreview =
    overrides?.registrationConsentPreview ?? config.REGISTRATION_CONSENT_PREVIEW;
  if (config.NODE_ENV === Environment.PRODUCTION && requestedConsentPreview) {
    logger.warn(
      'REGISTRATION_CONSENT_PREVIEW is ignored when NODE_ENV=production; preview consent remains disabled',
    );
  }

  const registerUserUseCase = new RegisterUserUseCase(
    userRepository,
    passwordHasher,
    emailVerificationService,
    logger,
    config.NODE_ENV !== Environment.PRODUCTION && requestedConsentPreview,
  );

  const loginUserUseCase = new LoginUserUseCase(
    userRepository,
    passwordHasher,
    tokenProvider,
    refreshTokenRepository,
    config.JWT_ACCESS_EXPIRY_MINUTES * 60,
  );

  const refreshTokenUseCase = new RefreshTokenUseCase(
    userRepository,
    tokenProvider,
    refreshTokenRepository,
    config.JWT_ACCESS_EXPIRY_MINUTES * 60,
  );

  const logoutUserUseCase = new LogoutUserUseCase(refreshTokenRepository, tokenProvider);

  const authController = new AuthController(
    registerUserUseCase,
    loginUserUseCase,
    refreshTokenUseCase,
    logoutUserUseCase,
    config,
  );

  // --- Birth Profile Module ---
  const birthProfileRepository = new PrismaBirthProfileRepository(prisma);
  const createBirthProfileUseCase = new CreateBirthProfileUseCase(birthProfileRepository);
  const getBirthProfileUseCase = new GetBirthProfileUseCase(birthProfileRepository);
  const updateBirthProfileUseCase = new UpdateBirthProfileUseCase(birthProfileRepository);
  const deleteBirthProfileUseCase = new DeleteBirthProfileUseCase(birthProfileRepository);
  const listBirthProfilesUseCase = new ListBirthProfilesUseCase(birthProfileRepository);
  const getBirthProfileSnapshotUseCase = new GetBirthProfileSnapshotUseCase(birthProfileRepository);

  const birthProfileController = new BirthProfileController(
    createBirthProfileUseCase,
    getBirthProfileUseCase,
    listBirthProfilesUseCase,
    updateBirthProfileUseCase,
    deleteBirthProfileUseCase,
  );

  const geoTzTimezoneAdapter = new GeoTzTimezoneAdapter();
  const locationSearchProvider =
    overrides?.locationSearchProvider ??
    new GeoNamesLocationSearchAdapter({ username: config.GEONAMES_USERNAME }, geoTzTimezoneAdapter);

  const searchBirthLocationsUseCase = new SearchBirthLocationsUseCase(locationSearchProvider);
  const locationSearchController = new LocationSearchController(searchBirthLocationsUseCase);

  // --- Chart Module ---
  const chartRepository = new PrismaChartRepository(prisma);

  const swissEph = new SwissEph();
  await initializeEphemerisProvider(swissEph);
  logger.info('Ephemeris Provider (Swiss Ephemeris WASM) initialized successfully', {
    module: 'chart',
  });
  const ephemerisProvider = new SwissEphemerisAdapter(swissEph);

  const chartBuilder = new ChartBuilder(ephemerisProvider);

  const interpretationContentProvider = new PrismaInterpretationContentProvider(prisma);
  const interpretationLookupService = new InterpretationLookupService(
    interpretationContentProvider,
    logger,
  );

  const createNatalChartUseCase = new CreateNatalChartUseCase(
    getBirthProfileSnapshotUseCase,
    chartBuilder,
    chartRepository,
    interpretationLookupService,
  );
  const getChartUseCase = new GetChartUseCase(chartRepository, interpretationLookupService);
  const listChartsUseCase = new ListChartsUseCase(chartRepository);
  const deleteChartUseCase = new DeleteChartUseCase(chartRepository);

  const chartController = new ChartController(
    createNatalChartUseCase,
    getChartUseCase,
    listChartsUseCase,
    deleteChartUseCase,
  );

  // --- Rate Limiters (S6.1.9 / D-S6-12: in-memory, health endpoints exempt) ---
  const rateLimiters = createAppRateLimiters({
    enabled: config.RATE_LIMIT_ENABLED,
    now: overrides?.rateLimitNow,
  });

  // --- Routers ---
  const routes: Router[] = [
    createHealthRoutes(healthController),
    createAuthRoutes(authController, authenticate, {
      register: rateLimiters.register,
      login: rateLimiters.login,
      refresh: rateLimiters.refresh,
    }),
    createUserRoutes(userController, authenticate, rateLimiters.deleteAccount),
    createBirthProfileRoutes(birthProfileController, authenticate),
    createLocationRoutes(locationSearchController, {
      search: rateLimiters.locationSearch,
    }),
    createChartRoutes(chartController, authenticate, {
      createNatal: rateLimiters.createNatalChart,
    }),
    createDocsRoutes(config),
  ];

  // --- App ---
  const app = createApp(config, logger, routes);

  return {
    app,
    rateLimiters,
    useCases: {
      createBirthProfileUseCase,
      getBirthProfileUseCase,
      updateBirthProfileUseCase,
      deleteBirthProfileUseCase,
      listBirthProfilesUseCase,
      searchBirthLocationsUseCase,
      getBirthProfileSnapshotUseCase,

      createNatalChartUseCase,
      getChartUseCase,
      listChartsUseCase,
      deleteChartUseCase,
    },
    repositories: {
      chartRepository,
    },
    providers: {
      ephemerisProvider,
    },
    shutdown: async () => {
      swissEph.close();
    },
  };
}
