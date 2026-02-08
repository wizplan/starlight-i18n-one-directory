---
title: Primeros pasos
description: Cómo configurar starlight-i18n-one-directory en tu proyecto.
---

## Instalación

```bash
npm install starlight-i18n-one-directory
```

## Configuración

Añade el plugin a tu `astro.config.mjs`:

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'es', label: 'Español' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## Crear contenido

Nombra tus archivos con sufijos de idioma:

```
src/content/docs/
├── index-en.md
├── index-es.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-es.md
```

## Comportamiento de respaldo

Cuando falta una traducción, el plugin muestra automáticamente el contenido del idioma predeterminado.
