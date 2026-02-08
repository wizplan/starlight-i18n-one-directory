import type { NormalizedConfig, RouteEntry } from '../types.js';
import { parseLocaleSuffix, normalizeSlug } from './locale-parser.js';

/**
 * Build a route path from base slug and locale
 * @param baseSlug - Base slug without locale (e.g., "guides/getting-started")
 * @param locale - Locale code
 * @param config - Normalized configuration
 * @returns Route path (e.g., "/ko/guides/getting-started")
 */
export function buildRoutePath(
  baseSlug: string,
  locale: string,
  config: NormalizedConfig
): string {
  const { defaultLocale, rootDefaultLocale } = config;
  const normalized = normalizeSlug(baseSlug);

  // No locale prefix for root default locale
  if (locale === defaultLocale && rootDefaultLocale) {
    return `/${normalized}`;
  }

  return `/${locale}/${normalized}`;
}

/**
 * Build a complete route map from content files
 * @param files - Array of file paths relative to content directory
 * @param config - Normalized configuration
 * @returns Map of route path to RouteEntry
 */
export function buildRouteMap(
  files: string[],
  config: NormalizedConfig
): Map<string, RouteEntry> {
  const routeMap = new Map<string, RouteEntry>();
  const slugToLocales = new Map<string, Map<string, string>>();

  // First pass: parse all files and build route entries
  for (const filePath of files) {
    const parsed = parseLocaleSuffix(filePath, config);
    const { locale, baseSlug } = parsed;

    // Build route path
    const routePath = buildRoutePath(baseSlug, locale, config);

    // Track translations for each base slug
    if (!slugToLocales.has(baseSlug)) {
      slugToLocales.set(baseSlug, new Map());
    }
    slugToLocales.get(baseSlug)!.set(locale, routePath);

    routeMap.set(routePath, {
      route: routePath,
      filePath,
      locale,
      baseSlug,
      translations: new Map(), // Will be filled in second pass
    });
  }

  // Second pass: populate translations for each route
  for (const [route, entry] of routeMap) {
    const translations = slugToLocales.get(entry.baseSlug);
    if (translations) {
      entry.translations = new Map(translations);
    }
  }

  return routeMap;
}

/**
 * Find the route for a specific locale and base slug
 * @param baseSlug - Base slug without locale
 * @param locale - Target locale code
 * @param routeMap - Built route map
 * @param config - Normalized configuration
 * @returns Route path or null if not found
 */
export function findRouteForLocale(
  baseSlug: string,
  locale: string,
  routeMap: Map<string, RouteEntry>,
  config: NormalizedConfig
): string | null {
  const targetRoute = buildRoutePath(baseSlug, locale, config);

  if (routeMap.has(targetRoute)) {
    return targetRoute;
  }

  return null;
}

/**
 * Resolve a missing translation based on configuration
 * @param baseSlug - Base slug without locale
 * @param requestedLocale - The locale that was requested
 * @param routeMap - Built route map
 * @param config - Normalized configuration
 * @returns Fallback route path or null based on missingTranslation config
 */
export function resolveMissingTranslation(
  baseSlug: string,
  requestedLocale: string,
  routeMap: Map<string, RouteEntry>,
  config: NormalizedConfig
): string | null {
  const { defaultLocale, missingTranslation } = config;

  // Check if the requested translation exists
  const requestedRoute = buildRoutePath(baseSlug, requestedLocale, config);
  if (routeMap.has(requestedRoute)) {
    return requestedRoute;
  }

  // Handle missing translation based on config
  switch (missingTranslation) {
    case 'fallback': {
      // Try to find the default locale version
      const fallbackRoute = buildRoutePath(baseSlug, defaultLocale, config);
      if (routeMap.has(fallbackRoute)) {
        return fallbackRoute;
      }
      return null;
    }
    case 'hide':
    case '404':
      return null;
    default:
      return null;
  }
}

/**
 * Get all available translations for a given route
 * @param route - Current route path
 * @param routeMap - Built route map
 * @returns Map of locale code to route path, or empty map if route not found
 */
export function getTranslationsForRoute(
  route: string,
  routeMap: Map<string, RouteEntry>
): Map<string, string> {
  const entry = routeMap.get(route);
  if (!entry) {
    return new Map();
  }
  return entry.translations;
}

/**
 * Extract locale from a URL path
 * @param pathname - URL pathname (e.g., "/ko/guides/getting-started")
 * @param config - Normalized configuration
 * @returns Locale code or null if not found in path
 */
export function extractLocaleFromPath(
  pathname: string,
  config: NormalizedConfig
): string | null {
  const normalized = normalizeSlug(pathname);
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return config.rootDefaultLocale ? config.defaultLocale : null;
  }

  const firstSegment = segments[0];
  const isValidLocale = config.locales.some((l) => l.code === firstSegment);

  if (isValidLocale) {
    return firstSegment;
  }

  // If rootDefaultLocale is true and no locale prefix, assume default locale
  if (config.rootDefaultLocale) {
    return config.defaultLocale;
  }

  return null;
}

/**
 * Generate a localized URL from a base path
 * @param basePath - Base path without locale
 * @param targetLocale - Target locale code
 * @param currentLocale - Current locale code (optional, for relative URLs)
 * @param config - Normalized configuration
 * @returns Localized URL path
 */
export function generateLocalizedUrl(
  basePath: string,
  targetLocale: string,
  config: NormalizedConfig
): string {
  const normalized = normalizeSlug(basePath);

  if (targetLocale === config.defaultLocale && config.rootDefaultLocale) {
    return `/${normalized}`;
  }

  return `/${targetLocale}/${normalized}`;
}
