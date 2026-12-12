import { Request, Response, NextFunction, RequestHandler } from 'express';

import { TooManyRequestsError } from '../errors/app-error.js';

export type RateLimitKeyResult = string | string[] | null | undefined;

export interface RateLimitOptions {
  name: string;
  windowMs: number;
  maxRequests: number;
  keyGenerator?: (req: Request) => RateLimitKeyResult;
  /** Maximum distinct keys retained in memory to prevent unbounded growth. Default: 10_000. */
  maxKeys?: number;
  /** Injectable clock for deterministic testing. Default: Date.now. */
  now?: () => number;
  /** When false, middleware is a no-op pass-through. Default: true. */
  enabled?: boolean;
}

export interface RateLimitMiddleware extends RequestHandler {
  reset: () => void;
}

interface CounterEntry {
  count: number;
  resetAt: number;
}

const DEFAULT_MAX_KEYS = 10_000;

export function getClientIp(req: Request): string {
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function normalizeKeys(raw: RateLimitKeyResult): string[] {
  if (!raw) return [];
  const arr = Array.isArray(raw) ? raw : [raw];
  const unique = new Set<string>();
  for (const key of arr) {
    if (typeof key === 'string' && key.length > 0) {
      unique.add(key);
    }
  }
  return Array.from(unique);
}

/**
 * In-memory fixed-window rate limiter (D-S6-12 / KG-S6-07: single-process MVP store).
 * Supports single or composite keys (e.g., IP + normalized email, or IP + userId).
 * Counters are lost on process restart and not shared across replicas.
 */
export function createRateLimitMiddleware(options: RateLimitOptions): RateLimitMiddleware {
  const {
    windowMs,
    maxRequests,
    keyGenerator = (req) => `ip:${getClientIp(req)}`,
    maxKeys = DEFAULT_MAX_KEYS,
    now = () => Date.now(),
    enabled = true,
  } = options;

  const store = new Map<string, CounterEntry>();

  const evictIfNeeded = (currentTime: number) => {
    if (store.size < maxKeys) return;

    for (const [key, entry] of store.entries()) {
      if (entry.resetAt <= currentTime) {
        store.delete(key);
      }
    }

    while (store.size >= maxKeys) {
      const oldestKey = store.keys().next().value;
      if (oldestKey === undefined) break;
      store.delete(oldestKey);
    }
  };

  const middleware: RateLimitMiddleware = ((req: Request, res: Response, next: NextFunction) => {
    if (!enabled) {
      return next();
    }

    const keys = normalizeKeys(keyGenerator(req));
    if (keys.length === 0) {
      return next();
    }

    const currentTime = now();
    let maxRetryAfterSeconds = 0;

    // 1. Atomic check across all keys before incrementing any counter
    for (const key of keys) {
      const entry = store.get(key);
      if (!entry) continue;

      if (entry.resetAt <= currentTime) {
        store.delete(key);
        continue;
      }

      if (entry.count >= maxRequests) {
        const retryAfterSeconds = Math.max(1, Math.ceil((entry.resetAt - currentTime) / 1000));
        if (retryAfterSeconds > maxRetryAfterSeconds) {
          maxRetryAfterSeconds = retryAfterSeconds;
        }
      }
    }

    if (maxRetryAfterSeconds > 0) {
      res.setHeader('Retry-After', String(maxRetryAfterSeconds));
      return next(
        new TooManyRequestsError('Too many requests, please try again later', maxRetryAfterSeconds),
      );
    }

    // 2. Increment counters for all keys
    for (const key of keys) {
      const existing = store.get(key);
      if (existing && existing.resetAt > currentTime) {
        existing.count += 1;
      } else {
        evictIfNeeded(currentTime);
        store.set(key, {
          count: 1,
          resetAt: currentTime + windowMs,
        });
      }
    }

    next();
  }) as RateLimitMiddleware;

  middleware.reset = () => {
    store.clear();
  };

  return middleware;
}

export interface AppRateLimiters {
  login: RateLimitMiddleware;
  register: RateLimitMiddleware;
  refresh: RateLimitMiddleware;
  createNatalChart: RateLimitMiddleware;
  locationSearch: RateLimitMiddleware;
  deleteAccount: RateLimitMiddleware;
  resetAll: () => void;
}

export interface AppRateLimitersConfig {
  enabled?: boolean;
  now?: () => number;
}

/**
 * Creates the MVP endpoint rate limiters for Sprint 6.
 * Health endpoints (/live, /ready, /health) are intentionally excluded.
 */
export function createAppRateLimiters(config: AppRateLimitersConfig = {}): AppRateLimiters {
  const { enabled = true, now } = config;

  // 1. POST /api/v1/auth/login: 10 req / 15 min — keyed by IP and normalized email (RAM only)
  const login = createRateLimitMiddleware({
    name: 'auth-login',
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
    enabled,
    now,
    keyGenerator: (req) => {
      const keys = [`ip:${getClientIp(req)}`];
      const body = req.body as Record<string, unknown> | undefined;
      if (body && typeof body.email === 'string') {
        const normalizedEmail = body.email.trim().toLowerCase();
        if (normalizedEmail.length > 0) {
          keys.push(`email:${normalizedEmail}`);
        }
      }
      return keys;
    },
  });

  // 2. POST /api/v1/auth/register: 5 req / 1 hour — keyed by IP
  const register = createRateLimitMiddleware({
    name: 'auth-register',
    windowMs: 60 * 60 * 1000,
    maxRequests: 5,
    enabled,
    now,
    keyGenerator: (req) => `ip:${getClientIp(req)}`,
  });

  // 3. POST /api/v1/auth/refresh: 60 req / 15 min — keyed by IP
  const refresh = createRateLimitMiddleware({
    name: 'auth-refresh',
    windowMs: 15 * 60 * 1000,
    maxRequests: 60,
    enabled,
    now,
    keyGenerator: (req) => `ip:${getClientIp(req)}`,
  });

  // 4. POST /api/v1/charts/natal: 30 req / 1 min — keyed by IP (and userId when authenticated)
  const createNatalChart = createRateLimitMiddleware({
    name: 'chart-natal',
    windowMs: 60 * 1000,
    maxRequests: 30,
    enabled,
    now,
    keyGenerator: (req) => {
      const keys = [`ip:${getClientIp(req)}`];
      if (req.user?.sub) {
        keys.push(`user:${req.user.sub}`);
      }
      return keys;
    },
  });

  // 5. GET /api/v1/locations/search: 30 req / 1 min — keyed by IP
  const locationSearch = createRateLimitMiddleware({
    name: 'location-search',
    windowMs: 60 * 1000,
    maxRequests: 30,
    enabled,
    now,
    keyGenerator: (req) => `ip:${getClientIp(req)}`,
  });

  const deleteAccount = createRateLimitMiddleware({
    name: 'user-delete-account',
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
    enabled,
    now,
    keyGenerator: (req) => [`ip:${getClientIp(req)}`, `user:${req.user!.sub}`],
  });

  return {
    login,
    register,
    refresh,
    createNatalChart,
    locationSearch,
    deleteAccount,
    resetAll: () => {
      login.reset();
      register.reset();
      refresh.reset();
      createNatalChart.reset();
      locationSearch.reset();
      deleteAccount.reset();
    },
  };
}
