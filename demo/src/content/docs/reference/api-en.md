---
title: API Reference
description: Exported functions and utilities from starlight-i18n-one-directory.
---

This page only exists in English to demonstrate the **fallback behavior**. When you switch to another language, this English content is displayed as a fallback.

## Exports

### `starlightI18nOneDir(config)`

The main plugin factory function.

```typescript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

const plugin = starlightI18nOneDir({
  locales: [...],
  defaultLocale: 'en',
});
```

### `createI18nMiddleware(config)`

Creates middleware for locale detection and redirection.

```typescript
import { createI18nMiddleware } from 'starlight-i18n-one-directory/middleware';

export const onRequest = createI18nMiddleware({
  locales: ['en', 'ko'],
  defaultLocale: 'en',
  autoDetect: true,
  storageKey: 'preferred-locale',
  rootDefaultLocale: false,
});
```

### Utility Functions

| Function | Description |
|----------|-------------|
| `normalizeConfig()` | Validates and normalizes plugin configuration |
| `parseLocaleSuffix()` | Extracts locale from filename suffix |
| `extractLocaleFromPath()` | Gets locale code from URL path |
| `buildLocalizedPath()` | Builds URL with locale prefix |
| `getPreferredLocaleFromHeader()` | Parses Accept-Language header |

### Types

```typescript
import type {
  LocaleConfig,
  I18nOneDirConfig,
  NormalizedConfig,
  MiddlewareConfig,
} from 'starlight-i18n-one-directory';
```
