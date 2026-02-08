// Configuration utilities
export {
  DEFAULT_CONFIG,
  normalizeConfig,
  getLocaleByCode,
  isValidLocale,
} from './config.js';

// Locale parsing utilities
export {
  normalizeSlug,
  parseLocaleSuffix,
  extractBaseSlugFromRoute,
  buildFilenameWithLocale,
  groupFilesByBaseSlug,
} from './locale-parser.js';

// Route mapping utilities
export {
  buildRoutePath,
  buildRouteMap,
  findRouteForLocale,
  resolveMissingTranslation,
  getTranslationsForRoute,
  extractLocaleFromPath,
  generateLocalizedUrl,
} from './route-mapper.js';
