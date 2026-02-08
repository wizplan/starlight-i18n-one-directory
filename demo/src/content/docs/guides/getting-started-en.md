---
title: Getting Started
description: How to set up starlight-i18n-one-directory in your project.
---

## Installation

```bash
npm install starlight-i18n-one-directory
```

## Configuration

Add the plugin to your `astro.config.mjs`:

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ko', label: '한국어' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## Create Content

Name your files with locale suffixes:

```
src/content/docs/
├── index-en.md
├── index-ko.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-ko.md
```

## Fallback Behavior

If a translation is missing, the plugin automatically falls back to the default locale. For example, this **Advanced Guide** page only exists in English — other languages will see the English version.
