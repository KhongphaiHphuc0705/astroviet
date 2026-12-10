import { z } from 'zod';

import { ExternalServiceError } from '../../../../shared/errors/app-error.js';
import { ErrorCode } from '../../../../shared/errors/error-codes.js';
import { defaultLogger } from '../../../../shared/logger/pino.logger.js';
import {
  ILocationSearchProvider,
  LocationSuggestion,
} from '../../domain/ports/location-search-provider.port.js';
import { ITimezoneProvider } from '../../domain/ports/timezone-provider.port.js';
import { Coordinates } from '../../domain/value-objects/coordinates.vo.js';

export interface GeoNamesConfig {
  username: string;
  /** Short-lived in-memory cache TTL in ms (default: 10 minutes). Set <= 0 to disable. */
  cacheTtlMs?: number;
  /** Max cached normalized queries retained in memory (default: 500). Set <= 0 to disable. */
  cacheMaxEntries?: number;
  /** Injectable clock for deterministic TTL tests. Default: Date.now. */
  now?: () => number;
}

const geoNameItemSchema = z.object({
  name: z.string(),
  lat: z.string(),
  lng: z.string(),
  adminName1: z.string().optional(),
  countryName: z.string().optional(),
});

type GeoNameItem = z.infer<typeof geoNameItemSchema>;

const geoNamesSearchResponseSchema = z.object({
  geonames: z.array(geoNameItemSchema),
});

interface CacheEntry {
  items: GeoNameItem[];
  expiresAt: number;
}

const DEFAULT_CACHE_TTL_MS = 10 * 60 * 1000;
const DEFAULT_CACHE_MAX_ENTRIES = 500;

function normalizeCacheKey(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export class GeoNamesLocationSearchAdapter implements ILocationSearchProvider {
  private readonly cache = new Map<string, CacheEntry>();
  private readonly cacheTtlMs: number;
  private readonly cacheMaxEntries: number;
  private readonly now: () => number;

  constructor(
    private readonly config: GeoNamesConfig,
    private readonly timezoneProvider: ITimezoneProvider,
  ) {
    this.cacheTtlMs = config.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
    this.cacheMaxEntries = config.cacheMaxEntries ?? DEFAULT_CACHE_MAX_ENTRIES;
    this.now = config.now ?? (() => Date.now());
  }

  public async search(query: string, dateContext: Date): Promise<LocationSuggestion[]> {
    const items = await this.getGeoNameItems(query);
    return this.mapItemsToSuggestions(items, dateContext);
  }

  public clearCache(): void {
    this.cache.clear();
  }

  private get isCacheEnabled(): boolean {
    return this.cacheTtlMs > 0 && this.cacheMaxEntries > 0;
  }

  private async getGeoNameItems(query: string): Promise<GeoNameItem[]> {
    const cacheKey = normalizeCacheKey(query);

    if (this.isCacheEnabled && cacheKey.length > 0) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        if (cached.expiresAt > this.now()) {
          // Refresh LRU recency on hit
          this.cache.delete(cacheKey);
          this.cache.set(cacheKey, cached);
          return cached.items;
        }
        this.cache.delete(cacheKey);
      }
    }

    const items = await this.fetchGeoNameItemsWithRetry(query, 1);

    if (this.isCacheEnabled && cacheKey.length > 0) {
      this.storeInCache(cacheKey, items);
    }

    return items;
  }

  private storeInCache(cacheKey: string, items: GeoNameItem[]): void {
    const currentTime = this.now();

    if (this.cache.size >= this.cacheMaxEntries) {
      for (const [key, entry] of this.cache.entries()) {
        if (entry.expiresAt <= currentTime) {
          this.cache.delete(key);
        }
      }
    }

    while (this.cache.size >= this.cacheMaxEntries) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey === undefined) break;
      this.cache.delete(oldestKey);
    }

    this.cache.set(cacheKey, {
      items,
      expiresAt: currentTime + this.cacheTtlMs,
    });
  }

  private async mapItemsToSuggestions(
    items: GeoNameItem[],
    dateContext: Date,
  ): Promise<LocationSuggestion[]> {
    const suggestions: LocationSuggestion[] = [];

    for (const item of items) {
      const latitude = parseFloat(item.lat);
      const longitude = parseFloat(item.lng);

      let historicalTimezoneId = '';
      try {
        const coordinates = Coordinates.create(latitude, longitude);
        historicalTimezoneId = await this.timezoneProvider.resolveHistorical(
          coordinates,
          dateContext,
        );
      } catch (err) {
        defaultLogger.warn(
          'Skipping location suggestion due to invalid coordinates or timezone resolution failure',
          { err, placeName: item.name },
        );
        continue;
      }

      const placeParts = [item.name, item.adminName1, item.countryName].filter(Boolean);

      suggestions.push({
        placeName: placeParts.join(', '),
        latitude,
        longitude,
        historicalTimezoneId,
      });
    }

    return suggestions;
  }

  private async fetchGeoNameItemsWithRetry(
    query: string,
    retriesLeft: number,
  ): Promise<GeoNameItem[]> {
    const url = new URL('https://secure.geonames.org/searchJSON');
    url.searchParams.append('q', query);
    url.searchParams.append('maxRows', '10');
    url.searchParams.append('username', this.config.username);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      let response: Response;
      try {
        response = await fetch(url.toString(), {
          signal: controller.signal,
          headers: {
            'User-Agent': 'Astroviet/1.0',
          },
        });
      } finally {
        clearTimeout(timeoutId);
      }

      if (!response.ok) {
        if (response.status >= 500 && retriesLeft > 0) {
          defaultLogger.warn('GeoNames 5xx error, retrying', { status: response.status });
          return this.fetchGeoNameItemsWithRetry(query, retriesLeft - 1);
        }

        throw new ExternalServiceError(
          ErrorCode.GEOCODING_PROVIDER_ERROR,
          `GeoNames API returned status ${response.status}`,
        );
      }

      const json = await response.json();
      const parsed = geoNamesSearchResponseSchema.safeParse(json);

      if (!parsed.success) {
        throw new ExternalServiceError(
          ErrorCode.GEOCODING_PROVIDER_ERROR,
          'Invalid response format from GeoNames',
        );
      }

      return parsed.data.geonames;
    } catch (err: unknown) {
      if (err instanceof ExternalServiceError) {
        throw err;
      }

      const error = err instanceof Error ? err : new Error(String(err));
      const cause = error.cause as Record<string, unknown> | undefined;
      const errorObj = error as unknown as Record<string, unknown>;

      if (
        error.name === 'AbortError' ||
        cause?.code === 'ECONNREFUSED' ||
        errorObj.type === 'system'
      ) {
        if (retriesLeft > 0) {
          defaultLogger.warn('Network error communicating with GeoNames, retrying', {
            error: error.message,
          });
          return this.fetchGeoNameItemsWithRetry(query, retriesLeft - 1);
        }

        defaultLogger.error('Failed to fetch from GeoNames after retries', { query });
        throw new ExternalServiceError(
          ErrorCode.EXTERNAL_SERVICE_ERROR,
          'Network error communicating with GeoNames',
        );
      }

      // Other errors like parse errors or unexpected issues
      if (retriesLeft > 0 && error.message?.includes('fetch')) {
        return this.fetchGeoNameItemsWithRetry(query, retriesLeft - 1);
      }

      throw new ExternalServiceError(
        ErrorCode.EXTERNAL_SERVICE_ERROR,
        error.message || 'Unknown error communicating with external service',
      );
    }
  }
}
