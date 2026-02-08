import type { Loader, LoaderContext } from 'astro/loaders';
import { glob } from 'astro/loaders';
import type { NormalizedConfig } from './types.js';
import { parseLocaleSuffix, groupFilesByBaseSlug } from './utils/locale-parser.js';
import { buildRoutePath } from './utils/route-mapper.js';

/**
 * Create a custom content loader for i18n with filename suffixes
 *
 * This loader extends Astro's glob loader to:
 * 1. Parse locale suffixes from filenames (e.g., "getting-started-ko.md")
 * 2. Generate locale-prefixed route IDs (e.g., "ko/guides/getting-started")
 * 3. Add locale metadata to each entry
 *
 * @param config - Normalized plugin configuration
 * @returns Astro Loader instance
 */
export function createI18nLoader(config: NormalizedConfig): Loader {
  return {
    name: 'starlight-i18n-one-directory-loader',

    async load(context: LoaderContext): Promise<void> {
      const { store, logger, parseData, generateDigest } = context;

      // Use glob loader to find all markdown files
      const pattern = '**/*.{md,mdx}';
      const baseLoader = glob({ pattern, base: config.contentDir });

      // Create a temporary context to collect entries from glob
      const tempEntries: Map<
        string,
        {
          id: string;
          data: Record<string, unknown>;
          body: string;
          filePath: string;
          digest: string;
        }
      > = new Map();

      // Custom store wrapper to intercept glob loader results
      const tempStore = {
        set: (entry: {
          id: string;
          data: Record<string, unknown>;
          body?: string;
          filePath?: string;
          digest?: string;
        }) => {
          if (entry.filePath) {
            tempEntries.set(entry.filePath, {
              id: entry.id,
              data: entry.data,
              body: entry.body ?? '',
              filePath: entry.filePath,
              digest: entry.digest ?? '',
            });
          }
        },
        get: (id: string) => store.get(id),
        delete: (id: string) => store.delete(id),
        clear: () => store.clear(),
        has: (id: string) => store.has(id),
        keys: () => store.keys(),
        values: () => store.values(),
        entries: () => store.entries(),
      };

      // Load entries using glob loader
      await baseLoader.load({
        ...context,
        store: tempStore as unknown as typeof store,
      });

      // Group files by base slug to track translations
      const fileList = Array.from(tempEntries.keys());
      const translationGroups = groupFilesByBaseSlug(fileList, config);

      // Process each entry with locale information
      for (const [filePath, entry] of tempEntries) {
        const parsed = parseLocaleSuffix(filePath, config);
        const { locale, baseSlug, hasExplicitLocale } = parsed;

        // Warn if file doesn't have explicit locale suffix
        if (!hasExplicitLocale) {
          logger.warn(
            `File "${filePath}" does not have a locale suffix. ` +
              `Expected pattern: filename${config.localeSuffixPattern.replace('{locale}', '<locale>')}.md`
          );
        }

        // Generate the route ID with locale prefix
        const routePath = buildRoutePath(baseSlug, locale, config);
        const routeId = routePath.replace(/^\//, ''); // Remove leading slash for ID

        // Find all available translations for this content
        const translations = translationGroups.get(baseSlug) ?? [];
        const translationMap: Record<string, string> = {};
        for (const t of translations) {
          const tRoutePath = buildRoutePath(
            baseSlug,
            t.locale,
            config
          ).replace(/^\//, '');
          translationMap[t.locale] = tRoutePath;
        }

        // Parse and validate data with locale metadata
        const enhancedData = await parseData({
          id: routeId,
          data: {
            ...entry.data,
            // Add locale metadata
            _i18n: {
              locale,
              baseSlug,
              isTranslation: locale !== config.defaultLocale,
              hasExplicitLocale,
              translations: translationMap,
              availableLocales: translations.map((t) => t.locale),
            },
          },
          filePath,
        });

        // Generate content digest for caching
        const digest = generateDigest(entry.body);

        // Store the processed entry with new ID
        store.set({
          id: routeId,
          data: enhancedData,
          body: entry.body,
          filePath,
          digest,
        });
      }

      // Log summary
      const localeCount = config.locales.length;
      const entryCount = store.keys().length;
      const baseSlugCount = translationGroups.size;

      logger.info(
        `Loaded ${entryCount} entries (${baseSlugCount} pages × ${localeCount} locales)`
      );

      // Warn about missing translations
      for (const [baseSlug, translations] of translationGroups) {
        const availableLocales = translations.map((t) => t.locale);
        const missingLocales = config.locales
          .map((l) => l.code)
          .filter((code) => !availableLocales.includes(code));

        if (missingLocales.length > 0 && config.missingTranslation !== 'hide') {
          logger.debug(
            `Page "${baseSlug}" missing translations for: ${missingLocales.join(', ')}`
          );
        }
      }
    },
  };
}

/**
 * Schema extension for i18n metadata
 * Can be used with Astro's content collections
 */
export const i18nSchema = {
  _i18n: {
    locale: 'string',
    baseSlug: 'string',
    isTranslation: 'boolean',
    hasExplicitLocale: 'boolean',
    translations: 'object',
    availableLocales: 'array',
  },
};
