---
title: Configuración
description: Referencia completa de configuración de starlight-i18n-one-directory.
---

## Opciones del plugin

### `locales` (requerido)

Array de configuraciones de idiomas. Cada objeto tiene las siguientes propiedades:

| Propiedad | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `code` | `string` | Sí | Código de idioma (ej: `en`, `ko`, `zh-CN`) |
| `label` | `string` | Sí | Nombre a mostrar (ej: `English`, `한국어`) |
| `lang` | `string` | No | Etiqueta de idioma BCP-47 |
| `dir` | `'ltr' \| 'rtl'` | No | Dirección del texto (por defecto: `ltr`) |

### `defaultLocale` (requerido)

El código del idioma predeterminado. Debe coincidir con uno de los códigos en el array `locales`.

```javascript
defaultLocale: 'en'
```

### `autoDetect`

Habilita la detección automática del idioma del navegador en la primera visita.

- **Tipo:** `boolean`
- **Por defecto:** `true`

### `localeSuffixPattern`

El patrón utilizado para los sufijos de idioma en los nombres de archivo.

- **Tipo:** `string`
- **Por defecto:** `'-{locale}'`

### `rootDefaultLocale`

Sirve el idioma predeterminado en la ruta raíz (`/`) en lugar de `/{locale}/`.

- **Tipo:** `boolean`
- **Por defecto:** `false`

### `storageKey`

Clave para almacenar la preferencia de idioma en localStorage/cookies.

- **Tipo:** `string`
- **Por defecto:** `'preferred-locale'`

### `storageType`

Dónde almacenar la preferencia de idioma.

- **Tipo:** `'localStorage' | 'cookie' | 'both'`
- **Por defecto:** `'both'`
