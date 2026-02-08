import type { MiddlewareConfig } from './types.js';

/**
 * Patterns for requests that should skip locale processing
 */
const SKIP_PATTERNS = [
  /^\/_/, // Internal Astro routes
  /^\/api\//, // API routes
  /^\/favicon/, // Favicon
  /^\/robots\.txt/, // Robots
  /^\/sitemap/, // Sitemap
  /\.[a-z0-9]+$/i, // Static assets with extensions (css, js, images, etc.)
];

/**
 * Check if a request should skip locale processing
 * @param pathname - URL pathname
 * @returns True if the request should be skipped
 */
export function shouldSkipRequest(pathname: string): boolean {
  return SKIP_PATTERNS.some((pattern) => pattern.test(pathname));
}

/**
 * Extract locale code from URL path
 * @param pathname - URL pathname (e.g., "/ko/guides/getting-started")
 * @param locales - Array of valid locale codes
 * @returns Locale code or null if not found
 */
export function extractLocaleFromPath(
  pathname: string,
  locales: string[]
): string | null {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  const firstSegment = segments[0];
  if (locales.includes(firstSegment)) {
    return firstSegment;
  }

  return null;
}

/**
 * Get preferred locale from Accept-Language header
 * @param acceptLanguage - Accept-Language header value
 * @param locales - Array of valid locale codes
 * @returns Matching locale code or null
 */
export function getPreferredLocaleFromHeader(
  acceptLanguage: string | null,
  locales: string[]
): string | null {
  if (!acceptLanguage) {
    return null;
  }

  // Parse Accept-Language header
  // Format: "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7"
  const languages = acceptLanguage
    .split(',')
    .map((lang) => {
      const [code, qValue] = lang.trim().split(';q=');
      return {
        code: code.trim().toLowerCase(),
        quality: qValue ? parseFloat(qValue) : 1.0,
      };
    })
    .sort((a, b) => b.quality - a.quality);

  // Find first matching locale
  for (const { code } of languages) {
    // Try exact match first (e.g., "ko-kr" -> "ko-KR")
    const exactMatch = locales.find((l) => l.toLowerCase() === code);
    if (exactMatch) {
      return exactMatch;
    }

    // Try language-only match (e.g., "ko-kr" -> "ko")
    const langOnly = code.split('-')[0];
    const langMatch = locales.find((l) => l.toLowerCase() === langOnly);
    if (langMatch) {
      return langMatch;
    }

    // Try matching locale that starts with the language
    const prefixMatch = locales.find((l) =>
      l.toLowerCase().startsWith(langOnly + '-')
    );
    if (prefixMatch) {
      return prefixMatch;
    }
  }

  return null;
}

/**
 * Build redirect URL with locale prefix
 * @param pathname - Original pathname
 * @param locale - Target locale
 * @param config - Middleware configuration
 * @returns New URL pathname with locale
 */
export function buildLocalizedPath(
  pathname: string,
  locale: string,
  config: MiddlewareConfig
): string {
  const { defaultLocale, rootDefaultLocale } = config;

  // Clean up pathname
  const cleanPath = pathname === '/' ? '' : pathname;

  // No prefix needed for default locale if rootDefaultLocale is true
  if (locale === defaultLocale && rootDefaultLocale) {
    return cleanPath || '/';
  }

  return `/${locale}${cleanPath}`;
}

/**
 * Create middleware handler for locale detection and redirection
 *
 * This middleware:
 * 1. Checks if the URL already has a locale prefix
 * 2. If not, determines the preferred locale from:
 *    - Cookie (stored preference)
 *    - Accept-Language header (browser preference)
 *    - Default locale (fallback)
 * 3. Redirects to the localized URL
 *
 * @param config - Middleware configuration
 * @returns Middleware handler function
 */
export function createI18nMiddleware(config: MiddlewareConfig) {
  const { locales, defaultLocale, autoDetect, storageKey, rootDefaultLocale } =
    config;

  return async function onRequest(
    context: {
      url: URL;
      request: Request;
      cookies: {
        get: (name: string) => { value: string } | undefined;
        set: (
          name: string,
          value: string,
          options?: Record<string, unknown>
        ) => void;
      };
      redirect: (url: string, status?: number) => Response;
      preferredLocale?: string;
    },
    next: () => Promise<Response>
  ): Promise<Response> {
    const { url, request, cookies, redirect } = context;
    const pathname = url.pathname;

    // Skip non-page requests
    if (shouldSkipRequest(pathname)) {
      return next();
    }

    // Check if URL already has a locale prefix
    const currentLocale = extractLocaleFromPath(pathname, locales);
    if (currentLocale) {
      // URL already has locale, continue
      return next();
    }

    // If rootDefaultLocale is true and path doesn't have locale,
    // it's served as default locale - no redirect needed
    if (rootDefaultLocale && !autoDetect) {
      return next();
    }

    // Auto-detect locale if enabled
    if (autoDetect) {
      let targetLocale: string | null = null;

      // 1. Check for stored preference in cookie
      const storedLocale = cookies.get(storageKey)?.value;
      if (storedLocale && locales.includes(storedLocale)) {
        targetLocale = storedLocale;
      }

      // 2. Check Accept-Language header
      if (!targetLocale) {
        const acceptLanguage = request.headers.get('accept-language');
        targetLocale = getPreferredLocaleFromHeader(acceptLanguage, locales);
      }

      // 3. Use Astro's preferredLocale if available
      if (!targetLocale && context.preferredLocale) {
        if (locales.includes(context.preferredLocale)) {
          targetLocale = context.preferredLocale;
        }
      }

      // 4. If no preference was detected at all (SSG mode with no cookies),
      // don't redirect — let client-side detection (public/index.html) handle it
      if (!targetLocale) {
        if (!storedLocale) {
          return next();
        }
        targetLocale = defaultLocale;
      }

      // If target is default and rootDefaultLocale is true, no redirect needed
      if (targetLocale === defaultLocale && rootDefaultLocale) {
        return next();
      }

      // Redirect to localized path
      const newPath = buildLocalizedPath(pathname, targetLocale, config);
      if (newPath !== pathname) {
        return redirect(newPath, 302);
      }
    }

    return next();
  };
}

/**
 * Generate client-side redirect script for SSG sites
 * This script runs on the client to detect browser language and redirect
 *
 * @param config - Middleware configuration
 * @returns HTML script tag content
 */
export function generateClientRedirectScript(config: MiddlewareConfig): string {
  const { locales, defaultLocale, storageKey, rootDefaultLocale } = config;

  return `
<script>
(function() {
  var storageKey = ${JSON.stringify(storageKey)};
  var locales = ${JSON.stringify(locales)};
  var defaultLocale = ${JSON.stringify(defaultLocale)};
  var rootDefaultLocale = ${JSON.stringify(rootDefaultLocale)};

  // Only run on root or paths without locale prefix
  var pathname = window.location.pathname;
  var segments = pathname.split('/').filter(Boolean);
  var hasLocale = segments.length > 0 && locales.indexOf(segments[0]) !== -1;

  if (hasLocale) return;

  // Check stored preference
  var stored = null;
  try {
    stored = localStorage.getItem(storageKey);
  } catch (e) {}

  if (!stored) {
    // Try to get from cookie
    var cookies = document.cookie.split(';');
    for (var i = 0; i < cookies.length; i++) {
      var cookie = cookies[i].trim();
      if (cookie.indexOf(storageKey + '=') === 0) {
        stored = cookie.substring(storageKey.length + 1);
        break;
      }
    }
  }

  var targetLocale = null;

  if (stored && locales.indexOf(stored) !== -1) {
    targetLocale = stored;
  } else {
    // Detect from browser
    var browserLangs = navigator.languages || [navigator.language];
    for (var i = 0; i < browserLangs.length; i++) {
      var lang = browserLangs[i].toLowerCase();
      // Exact match
      var exact = locales.find(function(l) { return l.toLowerCase() === lang; });
      if (exact) { targetLocale = exact; break; }
      // Language-only match
      var langOnly = lang.split('-')[0];
      var partial = locales.find(function(l) { return l.toLowerCase() === langOnly; });
      if (partial) { targetLocale = partial; break; }
    }
  }

  if (!targetLocale) {
    targetLocale = defaultLocale;
  }

  // No redirect needed for default locale with rootDefaultLocale
  if (targetLocale === defaultLocale && rootDefaultLocale) {
    return;
  }

  // Redirect
  var newPath = '/' + targetLocale + pathname;
  if (newPath !== pathname) {
    window.location.replace(newPath);
  }
})();
</script>`;
}

/**
 * Generate noscript fallback for SSG sites
 * @param defaultLocale - Default locale to redirect to
 * @param rootDefaultLocale - Whether default locale is at root
 * @returns HTML noscript tag content
 */
export function generateNoScriptFallback(
  defaultLocale: string,
  rootDefaultLocale: boolean
): string {
  if (rootDefaultLocale) {
    return ''; // No redirect needed
  }

  return `
<noscript>
  <meta http-equiv="refresh" content="0; url=/${defaultLocale}/">
</noscript>`;
}
