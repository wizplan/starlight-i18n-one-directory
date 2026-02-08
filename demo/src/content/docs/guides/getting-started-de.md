---
title: Erste Schritte
description: So richten Sie starlight-i18n-one-directory in Ihrem Projekt ein.
---

## Installation

```bash
npm install starlight-i18n-one-directory
```

## Konfiguration

Fügen Sie das Plugin zu Ihrer `astro.config.mjs` hinzu:

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'de', label: 'Deutsch' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## Inhalte erstellen

Benennen Sie Ihre Dateien mit Sprachsuffixen:

```
src/content/docs/
├── index-en.md
├── index-de.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-de.md
```

## Fallback-Verhalten

Wenn eine Übersetzung fehlt, zeigt das Plugin automatisch den Inhalt der Standardsprache an.
