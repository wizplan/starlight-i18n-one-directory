---
title: Configuration
description: Référence complète de configuration de starlight-i18n-one-directory.
---

## Options du plugin

### `locales` (requis)

Tableau de configurations de langues. Chaque objet a les propriétés suivantes :

| Propriété | Type | Requis | Description |
|-----------|------|--------|-------------|
| `code` | `string` | Oui | Code de langue (ex : `en`, `ko`, `zh-CN`) |
| `label` | `string` | Oui | Nom d'affichage (ex : `English`, `한국어`) |
| `lang` | `string` | Non | Balise de langue BCP-47 |
| `dir` | `'ltr' \| 'rtl'` | Non | Direction du texte (par défaut : `ltr`) |

### `defaultLocale` (requis)

Le code de la langue par défaut. Doit correspondre à l'un des codes du tableau `locales`.

```javascript
defaultLocale: 'en'
```

### `autoDetect`

Active la détection automatique de la langue du navigateur lors de la première visite.

- **Type :** `boolean`
- **Par défaut :** `true`

### `localeSuffixPattern`

Le modèle utilisé pour les suffixes de langue dans les noms de fichiers.

- **Type :** `string`
- **Par défaut :** `'-{locale}'`

### `rootDefaultLocale`

Sert la langue par défaut au chemin racine (`/`) au lieu de `/{locale}/`.

- **Type :** `boolean`
- **Par défaut :** `false`

### `storageKey`

Clé pour stocker la préférence de langue dans localStorage/cookies.

- **Type :** `string`
- **Par défaut :** `'preferred-locale'`

### `storageType`

Où stocker la préférence de langue.

- **Type :** `'localStorage' | 'cookie' | 'both'`
- **Par défaut :** `'both'`
