import type { I18nOneDirConfig, NormalizedConfig } from '../types.js';

/**
 * Default configuration values
 */
export const DEFAULT_CONFIG: Omit<NormalizedConfig, 'locales' | 'defaultLocale'> = {
  localeSuffixPattern: '-{locale}',
  contentDir: 'src/content/docs',
  autoDetect: true,
  storageKey: 'preferred-locale',
  storageType: 'both',
  rootDefaultLocale: false,
  missingTranslation: 'fallback',
};

/**
 * Normalize user configuration by applying default values
 * @param userConfig - User-provided configuration
 * @returns Normalized configuration with all defaults applied
 * @throws Error if required fields are missing or invalid
 */
export function normalizeConfig(userConfig: I18nOneDirConfig): NormalizedConfig {
  // Validate required fields
  if (!userConfig.locales || userConfig.locales.length === 0) {
    throw new Error('[starlight-i18n-one-directory] `locales` is required and must not be empty');
  }

  if (!userConfig.defaultLocale) {
    throw new Error('[starlight-i18n-one-directory] `defaultLocale` is required');
  }

  // Validate defaultLocale exists in locales
  const localeCodes = userConfig.locales.map((l) => l.code);
  if (!localeCodes.includes(userConfig.defaultLocale)) {
    throw new Error(
      `[starlight-i18n-one-directory] \`defaultLocale\` "${userConfig.defaultLocale}" must be one of the locale codes: ${localeCodes.join(', ')}`
    );
  }

  // Validate locale codes are unique
  const uniqueCodes = new Set(localeCodes);
  if (uniqueCodes.size !== localeCodes.length) {
    throw new Error('[starlight-i18n-one-directory] Locale codes must be unique');
  }

  return {
    ...DEFAULT_CONFIG,
    ...userConfig,
    locales: userConfig.locales,
    defaultLocale: userConfig.defaultLocale,
  };
}

/**
 * Get locale config by code
 * @param config - Normalized configuration
 * @param code - Locale code to find
 * @returns Locale config or undefined if not found
 */
export function getLocaleByCode(config: NormalizedConfig, code: string) {
  return config.locales.find((l) => l.code === code);
}

/**
 * Check if a locale code is valid
 * @param config - Normalized configuration
 * @param code - Locale code to check
 * @returns True if the locale code is valid
 */
export function isValidLocale(config: NormalizedConfig, code: string): boolean {
  return config.locales.some((l) => l.code === code);
}
