import type { NormalizedConfig, ParseResult } from '../types.js';

/**
 * Normalize a slug by removing special characters and standardizing format
 * @param slug - Raw slug string
 * @returns Normalized slug
 */
export function normalizeSlug(slug: string): string {
  return slug
    .replace(/\\/g, '/') // Normalize path separators
    .replace(/\/+/g, '/') // Remove duplicate slashes
    .replace(/^\/|\/$/g, ''); // Remove leading/trailing slashes
}

/**
 * Parse locale suffix from a file path
 * Extracts the locale code and base slug from filenames like "getting-started-ko.md"
 *
 * @param filePath - File path relative to content directory (e.g., "guides/getting-started-ko.md")
 * @param config - Normalized configuration
 * @returns Parsed result with locale and base slug
 *
 * @example
 * // With pattern '-{locale}' and file 'guides/getting-started-ko.md'
 * parseLocaleSuffix('guides/getting-started-ko.md', config)
 * // Returns: { locale: 'ko', baseSlug: 'guides/getting-started', ... }
 */
export function parseLocaleSuffix(filePath: string, config: NormalizedConfig): ParseResult {
  const { locales, defaultLocale, localeSuffixPattern } = config;

  // Normalize the file path
  const normalizedPath = normalizeSlug(filePath);

  // Extract directory, filename, and extension
  const lastSlash = normalizedPath.lastIndexOf('/');
  const dir = lastSlash >= 0 ? normalizedPath.slice(0, lastSlash) : '';
  const fullFilename = normalizedPath.slice(lastSlash + 1);

  // Match markdown extensions
  const extMatch = fullFilename.match(/\.(mdx?)$/i);
  const ext = extMatch?.[0] ?? '';
  const filename = fullFilename.slice(0, fullFilename.length - ext.length);

  // Build regex pattern from the suffix pattern
  // e.g., '-{locale}' becomes '-(en|ko|ja)$'
  const localeCodes = locales.map((l) => escapeRegExp(l.code)).join('|');
  const escapedPattern = escapeRegExp(localeSuffixPattern).replace(
    escapeRegExp('{locale}'),
    `(${localeCodes})`
  );
  const suffixRegex = new RegExp(`${escapedPattern}$`);

  const match = filename.match(suffixRegex);

  if (match && match[1]) {
    const detectedLocale = match[1];
    const baseName = filename.slice(0, filename.length - match[0].length);
    const baseSlug = dir ? `${dir}/${baseName}` : baseName;

    return {
      locale: detectedLocale,
      baseSlug: normalizeSlug(baseSlug),
      originalFilename: fullFilename,
      hasExplicitLocale: true,
    };
  }

  // No locale suffix found - this is an error since all files must have locale suffix
  // But we'll return defaultLocale for backwards compatibility during migration
  const baseSlug = dir ? `${dir}/${filename}` : filename;

  return {
    locale: defaultLocale,
    baseSlug: normalizeSlug(baseSlug),
    originalFilename: fullFilename,
    hasExplicitLocale: false,
  };
}

/**
 * Extract base slug from a route ID
 * @param routeId - Route ID (e.g., "ko/guides/getting-started")
 * @param locale - Locale code
 * @param config - Normalized configuration
 * @returns Base slug without locale prefix
 */
export function extractBaseSlugFromRoute(
  routeId: string,
  locale: string,
  config: NormalizedConfig
): string {
  const normalized = normalizeSlug(routeId);

  // If rootDefaultLocale is true and this is the default locale, no prefix to remove
  if (config.rootDefaultLocale && locale === config.defaultLocale) {
    return normalized;
  }

  // Remove locale prefix
  if (normalized.startsWith(`${locale}/`)) {
    return normalized.slice(locale.length + 1);
  }

  return normalized;
}

/**
 * Build a filename with locale suffix
 * @param baseSlug - Base slug without locale
 * @param locale - Locale code
 * @param config - Normalized configuration
 * @param extension - File extension (default: 'md')
 * @returns Filename with locale suffix
 */
export function buildFilenameWithLocale(
  baseSlug: string,
  locale: string,
  config: NormalizedConfig,
  extension: string = 'md'
): string {
  const suffix = config.localeSuffixPattern.replace('{locale}', locale);
  const normalized = normalizeSlug(baseSlug);
  const lastSlash = normalized.lastIndexOf('/');
  const dir = lastSlash >= 0 ? normalized.slice(0, lastSlash + 1) : '';
  const filename = lastSlash >= 0 ? normalized.slice(lastSlash + 1) : normalized;

  return `${dir}${filename}${suffix}.${extension}`;
}

/**
 * Escape special regex characters in a string
 * @param str - String to escape
 * @returns Escaped string safe for use in regex
 */
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Group files by their base slug to find all translations
 * @param files - Array of file paths
 * @param config - Normalized configuration
 * @returns Map of base slug to array of { locale, filePath }
 */
export function groupFilesByBaseSlug(
  files: string[],
  config: NormalizedConfig
): Map<string, Array<{ locale: string; filePath: string }>> {
  const groups = new Map<string, Array<{ locale: string; filePath: string }>>();

  for (const filePath of files) {
    const parsed = parseLocaleSuffix(filePath, config);
    const { baseSlug, locale } = parsed;

    if (!groups.has(baseSlug)) {
      groups.set(baseSlug, []);
    }

    groups.get(baseSlug)!.push({ locale, filePath });
  }

  return groups;
}
