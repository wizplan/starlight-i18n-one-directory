---
title: Premiers pas
description: Comment configurer starlight-i18n-one-directory dans votre projet.
---

## Installation

```bash
npm install starlight-i18n-one-directory
```

## Configuration

Ajoutez le plugin à votre `astro.config.mjs` :

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'fr', label: 'Français' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## Créer du contenu

Nommez vos fichiers avec des suffixes de langue :

```
src/content/docs/
├── index-en.md
├── index-fr.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-fr.md
```

## Comportement de repli

Lorsqu'une traduction est manquante, le plugin affiche automatiquement le contenu de la langue par défaut.
