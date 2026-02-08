import type { StarlightPlugin, StarlightUserConfig } from '@astrojs/starlight/types';
import type { I18nOneDirConfig, NormalizedConfig } from './types.js';
import { normalizeConfig } from './utils/config.js';
import { createI18nIntegration, buildStarlightLocalesConfig } from './integration.js';

/**
 * Starlight plugin for i18n with single directory structure
 *
 * This plugin enables internationalization using filename suffixes
 * (e.g., `getting-started-ko.md`) instead of locale-based directories.
 *
 * @param userConfig - Plugin configuration
 * @returns Starlight plugin instance
 *
 * @example
 * ```js
 * // astro.config.mjs
 * import starlight from '@astrojs/starlight';
 * import starlightI18nOneDir from 'starlight-i18n-one-directory';
 *
 * export default defineConfig({
 *   integrations: [
 *     starlight({
 *       title: 'My Docs',
 *       plugins: [
 *         starlightI18nOneDir({
 *           locales: [
 *             { code: 'en', label: 'English' },
 *             { code: 'ko', label: '한국어' },
 *             { code: 'ja', label: '日本語' },
 *           ],
 *           defaultLocale: 'en',
 *         }),
 *       ],
 *     }),
 *   ],
 * });
 * ```
 */
export function starlightI18nOneDir(userConfig: I18nOneDirConfig): StarlightPlugin {
  // Normalize configuration with defaults
  const config: NormalizedConfig = normalizeConfig(userConfig);

  return {
    name: 'starlight-i18n-one-directory',

    hooks: {
      setup({ config: starlightConfig, updateConfig, addIntegration, logger }) {
        logger.info('Initializing starlight-i18n-one-directory plugin');

        // Build Starlight-compatible locales configuration
        const localesConfig = buildStarlightLocalesConfig(config);

        // Determine default locale key for Starlight
        const defaultLocaleKey = config.rootDefaultLocale ? 'root' : config.defaultLocale;

        // Check for existing i18n configuration conflicts
        if (starlightConfig.locales && Object.keys(starlightConfig.locales).length > 0) {
          logger.warn(
            'Existing Starlight locales configuration detected. ' +
            'starlight-i18n-one-directory will override these settings.'
          );
        }

        // Update Starlight configuration
        const starlightUpdateConfig: Partial<StarlightUserConfig> = {
          // Set up locales
          locales: localesConfig,
          defaultLocale: defaultLocaleKey,

          // Override LanguageSelect component
          components: {
            ...starlightConfig.components,
            LanguageSelect: 'starlight-i18n-one-directory/components/LanguageSelect.astro',
          },
        };

        updateConfig(starlightUpdateConfig);

        // Add Astro integration for middleware and virtual module
        addIntegration(createI18nIntegration(config));

        // Log configuration summary
        logger.info(
          `Configured ${config.locales.length} locales: ${config.locales.map((l) => l.code).join(', ')}`
        );
        logger.info(`Default locale: ${config.defaultLocale}`);
        logger.info(`Locale suffix pattern: ${config.localeSuffixPattern}`);
        logger.info(`Auto-detect: ${config.autoDetect}`);
        logger.info(`Root default locale: ${config.rootDefaultLocale}`);
      },
    },
  };
}

/**
 * Re-export for convenience
 */
export { normalizeConfig } from './utils/config.js';
export { createI18nIntegration, buildStarlightLocalesConfig } from './integration.js';
export { createI18nLoader } from './loader.js';
export {
  createI18nMiddleware,
  generateClientRedirectScript,
  generateNoScriptFallback,
} from './middleware.js';

/**
 * Default export for easier importing
 */
export default starlightI18nOneDir;
