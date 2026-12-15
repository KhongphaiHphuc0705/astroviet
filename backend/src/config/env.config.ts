import 'dotenv/config';

import { z } from 'zod';

import { ConfigurationError } from '../shared/errors/app-error.js';
import { parseNumber } from '../shared/utils/parse.utils.js';

export enum Environment {
  DEVELOPMENT = 'development',
  PRODUCTION = 'production',
  TEST = 'test',
}

export type TrustProxyValue = boolean | number | string;

/**
 * Parses Express `trust proxy` setting from an environment string.
 * Secure default: `false` (do not trust `X-Forwarded-For` when accessed directly).
 *
 * Examples:
 * - omitted / "" / "false" / "0" -> false (direct access, no reverse proxy)
 * - "1" -> 1 (single reverse proxy such as Nginx or PaaS load balancer)
 * - "2" -> 2 (two hops, e.g., CDN -> Nginx -> backend)
 * - "true" -> true (trust all proxies — use only on isolated private networks)
 * - "loopback" / "127.0.0.1" / "10.0.0.0/8" -> passed through as Express subnet/preset
 */
export function parseTrustProxy(raw?: string): TrustProxyValue {
  if (raw === undefined) return false;
  const trimmed = raw.trim();
  if (trimmed === '') return false;

  const lower = trimmed.toLowerCase();
  if (lower === 'false' || lower === '0') return false;
  if (lower === 'true') return true;
  if (/^\d+$/.test(trimmed)) {
    return Number.parseInt(trimmed, 10);
  }
  return trimmed;
}

const envSchema = z.object({
  NODE_ENV: z.enum(Environment).default(Environment.DEVELOPMENT),
  REGISTRATION_CONSENT_PREVIEW: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  PORT: z
    .string()
    .optional()
    .transform((val) => parseNumber(val, 3000)),
  CORS_ORIGIN: z.string().url().or(z.string().startsWith('http')),
  DATABASE_URL: z.string().url(),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  TRUST_PROXY: z
    .string()
    .optional()
    .transform((val) => parseTrustProxy(val)),
  RATE_LIMIT_ENABLED: z
    .string()
    .optional()
    .transform((val) => val?.trim().toLowerCase() !== 'false'),
  CONTENT_DIR: z
    .string()
    .optional()
    .transform((val) => {
      const trimmed = val?.trim();
      return trimmed && trimmed.length > 0 ? trimmed : 'prisma/content';
    }),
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
