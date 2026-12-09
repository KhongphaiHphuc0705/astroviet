type RefreshHandler<T = unknown> = () => Promise<T>;

const DEFAULT_RATE_LIMIT_COOLDOWN_MS = 5_000;
const MAX_RATE_LIMIT_COOLDOWN_MS = 15 * 60 * 1000;

let handler: RefreshHandler | null = null;
let inFlight: Promise<unknown> | null = null;
let rateLimitedUntil = 0;
let lastRateLimitError: unknown = null;

function extractRateLimitInfo(error: unknown): {
  isRateLimited: boolean;
  cooldownMs: number;
} {
  if (!error || typeof error !== "object") {
    return { isRateLimited: false, cooldownMs: 0 };
  }
  const errObj = error as { status?: unknown; retryAfter?: unknown };
  if (errObj.status !== 429) {
    return { isRateLimited: false, cooldownMs: 0 };
  }
  const retryAfterSec =
    typeof errObj.retryAfter === "number" &&
    Number.isFinite(errObj.retryAfter) &&
    errObj.retryAfter > 0
      ? errObj.retryAfter
      : null;
  const cooldownMs = retryAfterSec
    ? Math.min(retryAfterSec * 1000, MAX_RATE_LIMIT_COOLDOWN_MS)
    : DEFAULT_RATE_LIMIT_COOLDOWN_MS;
  return { isRateLimited: true, cooldownMs };
}

export function setRefreshHandler<T>(newHandler: RefreshHandler<T>): void {
  handler = newHandler as RefreshHandler;
}

export function coordinateRefresh<T = unknown>(): Promise<T> {
  if (inFlight) {
    return inFlight as Promise<T>;
  }
  if (Date.now() < rateLimitedUntil && lastRateLimitError !== null) {
    return Promise.reject(lastRateLimitError);
  }
  if (!handler) {
    return Promise.reject(
      new Error("[auth-refresh-coordinator] No refresh handler registered."),
    );
  }
  const promise = handler()
    .then((result) => {
      rateLimitedUntil = 0;
      lastRateLimitError = null;
      return result;
    })
    .catch((error: unknown) => {
      const { isRateLimited, cooldownMs } = extractRateLimitInfo(error);
      if (isRateLimited) {
        rateLimitedUntil = Date.now() + cooldownMs;
        lastRateLimitError = error;
      }
      throw error;
    })
    .finally(() => {
      inFlight = null;
    });
  inFlight = promise;
  return promise as Promise<T>;
}

// Chỉ dùng trong test — reset module-level singleton state giữa các test file
export function __resetRefreshCoordinatorForTests(): void {
  handler = null;
  inFlight = null;
  rateLimitedUntil = 0;
  lastRateLimitError = null;
}
