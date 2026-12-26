import type { PageMeta } from "@shared/hooks/usePageMeta";

export const LANDING_SITE_NAME = "AstroViet";
export const DEFAULT_LANDING_DEV_SITE_URL = "http://localhost:5173";

/** Approved K-08.1 title (57 chars <= 60). */
export const LANDING_TITLE =
  "AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh";

/** Approved K-08.2 meta & OG description (146 chars <= 160). */
export const LANDING_DESCRIPTION =
  "Lập bản đồ sao cá nhân (lá số natal), xem bánh xe lá số trực quan, đọc diễn giải cơ bản và 15 bài kiến thức chiêm tinh phương Tây bằng tiếng Việt.";

export const LANDING_OG_IMAGE_PATH = "/og/astroviet-landing-1200x630.png";
export const LANDING_OG_IMAGE_WIDTH = 1200;
export const LANDING_OG_IMAGE_HEIGHT = 630;

/** Approved K-08.3 og:image:alt (73 chars). */
export const LANDING_OG_IMAGE_ALT =
  "AstroViet — Bản đồ sao phương Tây và kiến thức chiêm tinh bằng tiếng Việt";

export class LandingSeoError extends Error {
  readonly code: string;

  constructor(message: string, code = "INVALID_SITE_URL") {
    super(message);
    this.name = "LandingSeoError";
    this.code = code;
  }
}

export interface LandingSiteUrlResolution {
  readonly siteUrl: string | undefined;
  readonly invalidError?: Error;
}

/**
 * Validates and normalizes `VITE_SITE_URL` to a bare origin (`scheme://host[:port]`)
 * with no trailing slash, path, query, hash, or credentials (O-M4-09).
 */
export function normalizeLandingSiteUrl(raw: string): string {
  if (!raw || typeof raw !== "string" || raw.trim().length === 0) {
    throw new LandingSeoError(
      "Site URL must be a non-empty string",
      "EMPTY_SITE_URL",
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch (err) {
    throw new LandingSeoError(
      `Invalid site URL format: ${String(err)}`,
      "MALFORMED_URL",
    );
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new LandingSeoError(
      `Unsupported site URL protocol: ${parsed.protocol}`,
      "UNSUPPORTED_SCHEME",
    );
  }

  if (parsed.username || parsed.password) {
    throw new LandingSeoError(
      "Site URL must not contain credentials",
      "CONTAINS_CREDENTIALS",
    );
  }

  if (parsed.search) {
    throw new LandingSeoError(
      "Site URL must not contain query parameters",
      "CONTAINS_QUERY",
    );
  }

  if (parsed.hash) {
    throw new LandingSeoError(
      "Site URL must not contain a hash fragment",
      "CONTAINS_HASH",
    );
  }

  if (parsed.pathname !== "" && parsed.pathname !== "/") {
    throw new LandingSeoError(
      "Site URL must not contain a sub-path",
      "CONTAINS_PATH",
    );
  }

  return parsed.origin;
}

/**
 * Resolves `VITE_SITE_URL` for client-side Landing metadata (O-M4-09):
 * - Valid env value -> normalized origin.
 * - Invalid env value -> `{ siteUrl: undefined, invalidError }`.
 * - Missing in DEV -> `http://localhost:5173`.
 * - Missing in PROD -> `undefined` (never guesses a production domain).
 */
export function resolveLandingSiteUrl(
  raw: string | undefined,
  options: { readonly isDev: boolean },
): LandingSiteUrlResolution {
  if (typeof raw === "string" && raw.trim().length > 0) {
    try {
      return { siteUrl: normalizeLandingSiteUrl(raw.trim()) };
    } catch (err) {
      return {
        siteUrl: undefined,
        invalidError:
          err instanceof Error
            ? err
            : new Error(`Invalid VITE_SITE_URL: ${String(err)}`),
      };
    }
  }

  if (options.isDev) {
    return { siteUrl: DEFAULT_LANDING_DEV_SITE_URL };
  }

  return { siteUrl: undefined };
}

/**
 * Builds canonical & Open Graph metadata for the Landing Page (`/`).
 * Single source of truth shared by CSR (`usePageMeta`) and prerender (`S6.4.3c`).
 *
 * - Root canonical uses trailing slash `${origin}/` (O-M4-08).
 * - `og:image` is emitted as an absolute URL from `siteUrl` only when `siteUrl` is defined (O-M4-07 P1 / O-M4-09).
 * - Intentionally omits `twitter:*` tags (O-M4-07b).
 */
export function buildLandingSeo(siteUrl?: string): PageMeta {
  const origin =
    siteUrl !== undefined ? normalizeLandingSiteUrl(siteUrl) : undefined;
  const canonicalUrl = origin !== undefined ? `${origin}/` : undefined;
  const ogImageUrl =
    canonicalUrl !== undefined
      ? new URL(LANDING_OG_IMAGE_PATH, canonicalUrl).href
      : undefined;

  return {
    title: LANDING_TITLE,
    description: LANDING_DESCRIPTION,
    ...(canonicalUrl !== undefined ? { canonicalUrl } : {}),
    openGraph: {
      type: "website",
      title: LANDING_TITLE,
      description: LANDING_DESCRIPTION,
      ...(canonicalUrl !== undefined ? { url: canonicalUrl } : {}),
      ...(ogImageUrl !== undefined
        ? {
            image: ogImageUrl,
            imageWidth: LANDING_OG_IMAGE_WIDTH,
            imageHeight: LANDING_OG_IMAGE_HEIGHT,
            imageAlt: LANDING_OG_IMAGE_ALT,
          }
        : {}),
    },
  };
}
