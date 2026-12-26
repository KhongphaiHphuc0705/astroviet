import { useEffect, useMemo, useRef } from "react";

import { env } from "@shared/config/env";
import { reportError } from "@shared/lib/report-error";

import { resolveLandingSiteUrl } from "./seo";

export interface UseLandingSiteUrlOptions {
  readonly rawSiteUrl?: string | undefined;
  readonly isDev?: boolean;
}

/**
 * Resolves the normalized client `siteUrl` for the Landing Page (`/`)
 * and reports invalid `VITE_SITE_URL` values at most once per mount (O-M4-09).
 */
export function useLandingSiteUrl(
  options?: UseLandingSiteUrlOptions,
): string | undefined {
  const rawSiteUrl =
    options && "rawSiteUrl" in options ? options.rawSiteUrl : env.VITE_SITE_URL;
  const isDev =
    options?.isDev !== undefined ? options.isDev : import.meta.env.DEV;

  const resolution = useMemo(
    () => resolveLandingSiteUrl(rawSiteUrl, { isDev }),
    [rawSiteUrl, isDev],
  );

  const reportedErrorRef = useRef<Error | null>(null);
  useEffect(() => {
    if (
      resolution.invalidError &&
      reportedErrorRef.current !== resolution.invalidError
    ) {
      reportedErrorRef.current = resolution.invalidError;
      reportError(resolution.invalidError, "landing:invalid-site-url");
    }
  }, [resolution.invalidError]);

  return resolution.siteUrl;
}
