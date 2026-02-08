/**
 * starlight-i18n-one-directory
 *
 * Astro Starlight plugin for i18n with single directory structure
 * using filename suffixes (e.g., getting-started-ko.md)
 *
 * @packageDocumentation
 */

// Main plugin export
export { starlightI18nOneDir, default } from './plugin.js';

// Type exports
export type {
  LocaleConfig,
  I18nOneDirConfig,
  NormalizedConfig,
  ParseResult,
  RouteEntry,
  MiddlewareConfig,
} from './types.js';

// Configuration utilities
export {
  normalizeConfig,
  getLocaleByCode,
  isValidLocale,
  DEFAULT_CONFIG,
} from './utils/config.js';

// Locale parsing utilities
export {
  parseLocaleSuffix,
  normalizeSlug,
  extractBaseSlugFromRoute,
  buildFilenameWithLocale,
  groupFilesByBaseSlug,
} from './utils/locale-parser.js';

// Route mapping utilities
export {
  buildRoutePath,
  buildRouteMap,
  findRouteForLocale,
  resolveMissingTranslation,
  getTranslationsForRoute,
  extractLocaleFromPath,
  generateLocalizedUrl,
} from './utils/route-mapper.js';

// Integration exports
export {
  createI18nIntegration,
  buildStarlightLocalesConfig,
  getStarlightDefaultLocale,
  VIRTUAL_MODULE_ID,
} from './integration.js';

// Loader exports
export { createI18nLoader, i18nSchema } from './loader.js';

// Middleware exports
export {
  createI18nMiddleware,
  shouldSkipRequest,
  extractLocaleFromPath as extractLocaleFromPathMiddleware,
  getPreferredLocaleFromHeader,
  buildLocalizedPath,
  generateClientRedirectScript,
  generateNoScriptFallback,
} from './middleware.js';
