# starlight-i18n-one-directory

Astro Starlight plugin for internationalization (i18n) with a single directory structure using filename suffixes.

Instead of organizing content by locale directories:
```
src/content/docs/
├── en/
│   └── guides/
│       └── getting-started.md
└── ko/
    └── guides/
        └── getting-started.md
```

Use filename suffixes in a single directory:
```
src/content/docs/
└── guides/
    ├── getting-started-en.md
    ├── getting-started-ko.md
    └── getting-started-ja.md
```

## Features

- **Single directory structure** - All locale versions in the same folder
- **Filename suffix pattern** - Customizable suffix pattern (default: `-{locale}`)
- **Browser language detection** - Auto-redirect on first visit based on `Accept-Language`
- **Locale preference storage** - Saves user preference in localStorage/cookie
- **Language switcher** - Custom component with smooth locale switching
- **SSG & SSR support** - Works with both static and server-rendered sites
- **Missing translation fallback** - Configurable behavior for untranslated content

## Installation

```bash
npm install starlight-i18n-one-directory
```

## Quick Start

### 1. Configure the plugin

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ko', label: '한국어' },
            { code: 'ja', label: '日本語' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

### 2. Create content with locale suffixes

```
src/content/docs/
├── index-en.md
├── index-ko.md
├── index-ja.md
├── guides/
│   ├── getting-started-en.md
│   ├── getting-started-ko.md
│   ├── getting-started-ja.md
│   └── advanced-en.md          # Only English (others fallback)
└── reference/
    ├── api-en.md
    └── api-ko.md
```

### 3. Generated routes

| Route | File |
|-------|------|
| `/en/` | `index-en.md` |
| `/ko/` | `index-ko.md` |
| `/ja/` | `index-ja.md` |
| `/en/guides/getting-started` | `getting-started-en.md` |
| `/ko/guides/getting-started` | `getting-started-ko.md` |
| `/ja/guides/getting-started` | `getting-started-ja.md` |
| `/ja/guides/advanced` | `advanced-en.md` (fallback) |

## Configuration Options

```typescript
interface I18nOneDirConfig {
  // Required
  locales: LocaleConfig[];      // List of supported locales
  defaultLocale: string;        // Default locale code

  // Optional
  localeSuffixPattern?: string; // Filename suffix pattern (default: '-{locale}')
  contentDir?: string;          // Content directory (default: 'src/content/docs')
  autoDetect?: boolean;         // Auto-detect browser language (default: true)
  storageKey?: string;          // Storage key for preference (default: 'preferred-locale')
  storageType?: 'localStorage' | 'cookie' | 'both'; // Storage type (default: 'both')
  rootDefaultLocale?: boolean;  // Serve default locale at root (default: false)
  missingTranslation?: 'fallback' | 'hide' | '404'; // Missing translation behavior (default: 'fallback')
}

interface LocaleConfig {
  code: string;          // Locale code (e.g., 'en', 'ko', 'ja')
  label: string;         // Display label (e.g., 'English', '한국어')
  lang?: string;         // BCP-47 tag (defaults to code)
  dir?: 'ltr' | 'rtl';   // Text direction (default: 'ltr')
}
```

### Configuration Examples

#### Root default locale (no prefix for default)

```javascript
starlightI18nOneDir({
  locales: [
    { code: 'en', label: 'English' },
    { code: 'ko', label: '한국어' },
  ],
  defaultLocale: 'en',
  rootDefaultLocale: true, // /guides/intro instead of /en/guides/intro
})
```

#### Custom suffix pattern

```javascript
starlightI18nOneDir({
  locales: [
    { code: 'en', label: 'English' },
    { code: 'ko', label: '한국어' },
  ],
  defaultLocale: 'en',
  localeSuffixPattern: '.{locale}', // getting-started.ko.md
})
```

#### RTL language support

```javascript
starlightI18nOneDir({
  locales: [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
    { code: 'he', label: 'עברית', dir: 'rtl' },
  ],
  defaultLocale: 'en',
})
```

#### Disable auto-detection

```javascript
starlightI18nOneDir({
  locales: [
    { code: 'en', label: 'English' },
    { code: 'ko', label: '한국어' },
  ],
  defaultLocale: 'en',
  autoDetect: false, // Don't redirect based on browser language
})
```

## How It Works

### Browser Language Detection

On first visit:
1. Check for stored locale preference (cookie/localStorage)
2. Parse `Accept-Language` header from browser
3. Match against configured locales
4. Redirect to matched locale or default

### Language Switcher

The plugin overrides Starlight's `LanguageSelect` component to:
- Generate correct URLs based on current page
- Store locale preference when user switches
- Dispatch `starlight-i18n-locale-change` custom event

### Missing Translations

When a translation is missing:
- `'fallback'` (default): Show default locale content
- `'hide'`: Hide from navigation
- `'404'`: Return 404 error

## Local Development & Testing

### Method 1: npm link

```bash
# In the plugin directory
cd starlight-i18n-one-directory
npm install
npm run build
npm link

# In your Starlight project
cd ../my-starlight-project
npm link starlight-i18n-one-directory
```

### Method 2: Local path installation

```json
// In your project's package.json
{
  "dependencies": {
    "starlight-i18n-one-directory": "file:../starlight-i18n-one-directory"
  }
}
```

```bash
npm install
```

### Method 3: npm pack

```bash
# In the plugin directory
npm run build
npm pack
# Creates starlight-i18n-one-directory-0.1.0.tgz

# In your Starlight project
npm install ../starlight-i18n-one-directory/starlight-i18n-one-directory-0.1.0.tgz
```

## API Reference

### Main Export

```typescript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

// Or named import
import { starlightI18nOneDir } from 'starlight-i18n-one-directory';
```

### Utility Functions

```typescript
import {
  // Configuration
  normalizeConfig,
  DEFAULT_CONFIG,

  // Locale parsing
  parseLocaleSuffix,
  normalizeSlug,

  // Route mapping
  buildRoutePath,
  buildRouteMap,
  extractLocaleFromPath,
  generateLocalizedUrl,

  // Middleware
  createI18nMiddleware,
  generateClientRedirectScript,
} from 'starlight-i18n-one-directory';
```

### Types

```typescript
import type {
  LocaleConfig,
  I18nOneDirConfig,
  NormalizedConfig,
  ParseResult,
  RouteEntry,
  MiddlewareConfig,
} from 'starlight-i18n-one-directory';
```

## Requirements

- Astro >= 5.0.0
- @astrojs/starlight >= 0.30.0

## License

MIT License - see [LICENSE](LICENSE) for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Related

- [Astro](https://astro.build/)
- [Starlight](https://starlight.astro.build/)
- [Starlight i18n Guide](https://starlight.astro.build/guides/i18n/)
