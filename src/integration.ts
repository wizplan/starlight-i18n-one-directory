import type { AstroIntegration } from 'astro';
import type { NormalizedConfig, MiddlewareConfig } from './types.js';

/**
 * Virtual module ID for injecting configuration
 */
export const VIRTUAL_MODULE_ID = 'virtual:starlight-i18n-one-directory-config';
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID;

/**
 * Create an Astro integration for the i18n plugin
 *
 * This integration:
 * 1. Injects a virtual module with the plugin configuration
 * 2. Sets up the Vite plugin to resolve the virtual module
 * 3. Optionally configures Astro's i18n routing
 *
 * @param config - Normalized plugin configuration
 * @returns Astro integration
 */
export function createI18nIntegration(config: NormalizedConfig): AstroIntegration {
  // Create middleware config subset
  const middlewareConfig: MiddlewareConfig = {
    locales: config.locales.map((l) => l.code),
    defaultLocale: config.defaultLocale,
    autoDetect: config.autoDetect,
    storageKey: config.storageKey,
    rootDefaultLocale: config.rootDefaultLocale,
  };

  return {
    name: 'starlight-i18n-one-directory-integration',

    hooks: {
      'astro:config:setup': ({ updateConfig, injectScript, config: astroConfig }) => {
        // Update Astro config with i18n settings
        updateConfig({
          // Configure Astro's built-in i18n
          i18n: {
            defaultLocale: config.defaultLocale,
            locales: config.locales.map((l) => l.code),
            routing: {
              prefixDefaultLocale: !config.rootDefaultLocale,
              redirectToDefaultLocale: false,
              fallbackType: 'rewrite' as const,
            },
          },
          // Add Vite plugin for virtual module
          vite: {
            plugins: [
              createVirtualModulePlugin(middlewareConfig),
            ],
          },
        });

        // Inject client-side locale storage script for SSG
        if (astroConfig.output === 'static' || !astroConfig.output) {
          injectScript(
            'head-inline',
            generateLocaleStorageScript(config)
          );
        }
      },

      'astro:config:done': ({ config: astroConfig }) => {
        // Log configuration summary
        console.log(
          `[starlight-i18n-one-directory] Configured ${config.locales.length} locales: ${config.locales.map((l) => l.code).join(', ')}`
        );
        console.log(
          `[starlight-i18n-one-directory] Default locale: ${config.defaultLocale}`
        );
        console.log(
          `[starlight-i18n-one-directory] Output mode: ${astroConfig.output || 'static'}`
        );
      },
    },
  };
}

/**
 * Create Vite plugin for virtual module resolution
 * @param config - Middleware configuration to inject
 * @returns Vite plugin
 */
function createVirtualModulePlugin(config: MiddlewareConfig) {
  return {
    name: 'starlight-i18n-one-directory-vite-plugin',

    resolveId(id: string) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
      return null;
    },

    load(id: string) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        return `export default ${JSON.stringify(config)};`;
      }
      return null;
    },
  };
}

/**
 * Generate client-side script for locale preference storage
 * This script ensures locale preference persists across page loads
 *
 * @param config - Normalized configuration
 * @returns JavaScript code as string
 */
function generateLocaleStorageScript(config: NormalizedConfig): string {
  const { storageKey, storageType, locales, defaultLocale } = config;
  const localeCodes = locales.map((l) => l.code);

  return `
(function() {
  var storageKey = ${JSON.stringify(storageKey)};
  var storageType = ${JSON.stringify(storageType)};
  var locales = ${JSON.stringify(localeCodes)};
  var defaultLocale = ${JSON.stringify(defaultLocale)};

  // Extract current locale from URL
  var pathname = window.location.pathname;
  var segments = pathname.split('/').filter(Boolean);
  var currentLocale = segments.length > 0 && locales.indexOf(segments[0]) !== -1
    ? segments[0]
    : defaultLocale;

  // Store current locale
  function storeLocale(locale) {
    if (storageType === 'localStorage' || storageType === 'both') {
      try {
        localStorage.setItem(storageKey, locale);
      } catch (e) {}
    }
    if (storageType === 'cookie' || storageType === 'both') {
      document.cookie = storageKey + '=' + locale + '; path=/; max-age=31536000; SameSite=Lax';
    }
  }

  // Store the current locale
  storeLocale(currentLocale);

  // Listen for locale changes (e.g., from language switcher)
  window.addEventListener('starlight-i18n-locale-change', function(e) {
    if (e.detail && e.detail.locale) {
      storeLocale(e.detail.locale);
    }
  });
})();
`;
}

/**
 * Build Starlight-compatible locales configuration
 * @param config - Normalized configuration
 * @returns Starlight locales config object
 */
export function buildStarlightLocalesConfig(config: NormalizedConfig): Record<string, { label: string; lang?: string; dir?: 'ltr' | 'rtl' }> {
  const localesConfig: Record<string, { label: string; lang?: string; dir?: 'ltr' | 'rtl' }> = {};

  for (const locale of config.locales) {
    const key = locale.code === config.defaultLocale && config.rootDefaultLocale
      ? 'root'
      : locale.code;

    localesConfig[key] = {
      label: locale.label,
      lang: locale.lang || locale.code,
      dir: locale.dir,
    };
  }

  return localesConfig;
}

/**
 * Get the Starlight default locale key
 * @param config - Normalized configuration
 * @returns Locale key for Starlight
 */
export function getStarlightDefaultLocale(config: NormalizedConfig): string {
  return config.rootDefaultLocale ? 'root' : config.defaultLocale;
}
