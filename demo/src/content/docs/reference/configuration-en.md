---
title: Configuration
description: Complete configuration reference for starlight-i18n-one-directory.
---

## Plugin Options

### `locales` (required)

An array of locale configurations. Each locale object has the following properties:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `code` | `string` | Yes | Locale code (e.g., `en`, `ko`, `zh-CN`) |
| `label` | `string` | Yes | Display name (e.g., `English`, `한국어`) |
| `lang` | `string` | No | BCP-47 language tag |
| `dir` | `'ltr' \| 'rtl'` | No | Text direction (default: `ltr`) |

### `defaultLocale` (required)

The default locale code. Must match one of the locale codes in the `locales` array.

```javascript
defaultLocale: 'en'
```

### `autoDetect`

Enable automatic browser language detection on first visit.

- **Type:** `boolean`
- **Default:** `true`

### `localeSuffixPattern`

The pattern used for locale suffixes in filenames.

- **Type:** `string`
- **Default:** `'-{locale}'`

### `rootDefaultLocale`

Serve the default locale at the root path (`/`) instead of `/{locale}/`.

- **Type:** `boolean`
- **Default:** `false`

### `storageKey`

Key used for storing locale preference in localStorage/cookies.

- **Type:** `string`
- **Default:** `'preferred-locale'`

### `storageType`

Where to store the locale preference.

- **Type:** `'localStorage' | 'cookie' | 'both'`
- **Default:** `'both'`
