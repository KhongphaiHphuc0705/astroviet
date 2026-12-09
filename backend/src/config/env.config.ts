import 'dotenv/config';

import { z } from 'zod';

import { ConfigurationError } from '../shared/errors/app-error.js';
import { parseNumber } from '../shared/utils/parse.utils.js';

export enum Environment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TEST = 'test',
}

const envSchema = z.object({
  NODE_ENV: z.enum(Environment).default(Environment.DEVELOPMENT),
  PORT: z
    .string()
    .optional()
    .transform((val) => parseNumber(val, 3000)),
  CORS_ORIGIN: z.string().url().or(z.string().startsWith('http')),
  DATABASE_URL: z.string().url(),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRY_MINUTES: z
    .string()
    .optional()
    .transform((val) => parseNumber(val, 15)),
  JWT_REFRESH_EXPIRY_DAYS: z
    .string()
    .optional()
    .transform((val) => parseNumber(val, 30)),
  GEONAMES_USERNAME: z.string().min(1),
});

export type AppConfig = z.infer<typeof envSchema>;

const result = envSchema.safeParse(process.env);

if (!result.success) {
  throw new ConfigurationError('Invalid environment configuration', {
    errors: z.treeifyError(result.error),
  });
}

export const env = result.data;
