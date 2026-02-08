import { createI18nMiddleware } from 'starlight-i18n-one-directory/middleware';

const locales = ['en', 'ko', 'ja', 'zh-CN', 'es', 'fr', 'de', 'ar'];
const defaultLocale = 'en';
const storageKey = 'preferred-locale';

const i18nMiddleware = createI18nMiddleware({
  locales,
  defaultLocale,
  autoDetect: true,
  storageKey,
  rootDefaultLocale: false,
});

// Client-side language detection HTML for root path
// Only uses navigator.languages — ignores stored preferences so that
// browser language always takes priority on the root landing page.
// The language switcher component stores preferences for subsequent navigation.
const redirectHTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Redirecting...</title>
<script>
(function() {
  var locales = ${JSON.stringify(locales)};
  var defaultLocale = ${JSON.stringify(defaultLocale)};

  // Detect from browser language settings (navigator.languages)
  var browserLangs = navigator.languages || [navigator.language];
  var target = null;

  for (var i = 0; i < browserLangs.length; i++) {
    var lang = browserLangs[i].toLowerCase();

    // Exact match (e.g., "ko" -> "ko", "zh-cn" -> "zh-CN")
    for (var j = 0; j < locales.length; j++) {
      if (locales[j].toLowerCase() === lang) { target = locales[j]; break; }
    }
    if (target) break;

    // Language-only match (e.g., "ko-KR" -> "ko")
    var langOnly = lang.split('-')[0];
    for (var j = 0; j < locales.length; j++) {
      if (locales[j].toLowerCase() === langOnly) { target = locales[j]; break; }
    }
    if (target) break;

    // Prefix match (e.g., "zh" -> "zh-CN")
    for (var j = 0; j < locales.length; j++) {
      if (locales[j].toLowerCase().startsWith(langOnly + '-')) { target = locales[j]; break; }
    }
    if (target) break;
  }

  if (!target) target = defaultLocale;

  console.log('[i18n] Browser languages:', browserLangs);
  console.log('[i18n] Detected locale:', target);

  window.location.replace('/' + target + '/');
})();
</script>
<noscript><meta http-equiv="refresh" content="0; url=/en/"></noscript>
</head>
<body></body>
</html>`;

export async function onRequest(context: any, next: () => Promise<Response>) {
  // Root path: serve client-side language detection page
  if (context.url.pathname === '/') {
    return new Response(redirectHTML, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }
  return i18nMiddleware(context, next);
}
