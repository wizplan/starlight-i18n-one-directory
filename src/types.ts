/**
 * Configuration for a single locale
 */
export interface LocaleConfig {
  /**
   * Locale code (e.g., 'en', 'ko', 'ja', 'zh-CN')
   * Used as filename suffix and URL prefix
   */
  code: string;

  /**
   * Display label shown in the language switcher
   * (e.g., 'English', '한국어', '日本語')
   */
  label: string;

  /**
   * BCP-47 language tag (defaults to `code` if not specified)
   * Used for HTML lang attribute
   */
  lang?: string;

  /**
   * Text direction for this locale
   * @default 'ltr'
   */
  dir?: 'ltr' | 'rtl';
}

/**
 * User-facing configuration options for the plugin
 */
export interface I18nOneDirConfig {
  /**
   * List of supported locales
   * @required
   * @example
   * locales: [
   *   { code: 'en', label: 'English' },
   *   { code: 'ko', label: '한국어' },
   *   { code: 'ja', label: '日本語' }
   * ]
   */
  locales: LocaleConfig[];

  /**
   * Default locale code used for fallback content
   * Must match one of the locale codes in `locales`
   * @required
   */
  defaultLocale: string;

  /**
   * Pattern for locale suffix in filenames
   * Use `{locale}` as placeholder for the locale code
   * @default '-{locale}'
   * @example
   * // For files like "getting-started-ko.md"
   * localeSuffixPattern: '-{locale}'
   * // For files like "getting-started.ko.md"
   * localeSuffixPattern: '.{locale}'
   */
  localeSuffixPattern?: string;

  /**
   * Path to content directory relative to project root
   * @default 'src/content/docs'
   */
  contentDir?: string;

  /**
   * Enable automatic locale detection on first visit
   * Uses Accept-Language header and stored preferences
   * @default true
   */
  autoDetect?: boolean;

  /**
   * Storage key for locale preference
   * Used for both localStorage and cookie
   * @default 'preferred-locale'
   */
  storageKey?: string;

  /**
   * Storage mechanism for locale preference
   * - 'localStorage': Browser localStorage only
   * - 'cookie': HTTP cookie only (works with SSR)
   * - 'both': Use both localStorage and cookie
   * @default 'both'
   */
  storageType?: 'localStorage' | 'cookie' | 'both';

  /**
   * Serve default locale content at root without locale prefix
   * If true: /guides/intro serves default locale
   * If false: /en/guides/intro serves default locale
   * @default false
   */
  rootDefaultLocale?: boolean;

  /**
   * Behavior when a translation is missing for a page
   * - 'fallback': Show the default locale version
   * - 'hide': Hide the page from navigation (404 if accessed directly)
   * - '404': Return 404 error
   * @default 'fallback'
   */
  missingTranslation?: 'fallback' | 'hide' | '404';
}

/**
 * Normalized internal configuration with all defaults applied
 * All optional fields become required after normalization
 */
export interface NormalizedConfig {
  locales: LocaleConfig[];
  defaultLocale: string;
  localeSuffixPattern: string;
  contentDir: string;
  autoDetect: boolean;
  storageKey: string;
  storageType: 'localStorage' | 'cookie' | 'both';
  rootDefaultLocale: boolean;
  missingTranslation: 'fallback' | 'hide' | '404';
}

/**
 * Result of parsing a filename to extract locale information
 */
export interface ParseResult {
  /** Detected locale code */
  locale: string;

  /** Base slug without locale suffix (e.g., 'guides/getting-started') */
  baseSlug: string;

  /** Original filename with extension (e.g., 'getting-started-ko.md') */
  originalFilename: string;

  /** Whether locale was explicitly found in filename */
  hasExplicitLocale: boolean;
}

/**
 * Route entry representing a content page
 */
export interface RouteEntry {
  /** Route path (e.g., '/ko/guides/getting-started') */
  route: string;

  /** Source file path relative to content directory */
  filePath: string;

  /** Locale code for this route */
  locale: string;

  /** Base slug without locale (e.g., 'guides/getting-started') */
  baseSlug: string;

  /** Map of available translations (locale code -> route path) */
  translations: Map<string, string>;
}

/**
 * Configuration passed to middleware
 */
export interface MiddlewareConfig {
  locales: string[];
  defaultLocale: string;
  autoDetect: boolean;
  storageKey: string;
  rootDefaultLocale: boolean;
}

