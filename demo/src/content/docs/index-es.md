---
title: Bienvenido a i18n One Directory
description: Un plugin de Starlight para i18n en un solo directorio usando sufijos en los nombres de archivo.
---

## ¿Qué es esto?

**starlight-i18n-one-directory** es un plugin de Astro Starlight que permite la internacionalización usando sufijos en los nombres de archivo en lugar de subdirectorios por idioma.

### Enfoque tradicional (basado en directorios)
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### Nuestro enfoque (basado en sufijos)
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## Características

- **Directorio único** — Todas las traducciones juntas
- **Sufijos de archivo** — Convención simple `-{locale}`
- **Soporte RTL** — Árabe, hebreo y más
- **Respaldo** — Las traducciones faltantes usan el idioma predeterminado
- **Selector de idioma** — Componente de selección integrado
- **Detección del navegador** — Detección automática del idioma preferido
