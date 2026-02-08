---
title: Konfiguration
description: Vollständige Konfigurationsreferenz für starlight-i18n-one-directory.
---

## Plugin-Optionen

### `locales` (erforderlich)

Array von Sprachkonfigurationen. Jedes Objekt hat folgende Eigenschaften:

| Eigenschaft | Typ | Erforderlich | Beschreibung |
|-------------|-----|--------------|--------------|
| `code` | `string` | Ja | Sprachcode (z.B. `en`, `ko`, `zh-CN`) |
| `label` | `string` | Ja | Anzeigename (z.B. `English`, `한국어`) |
| `lang` | `string` | Nein | BCP-47 Sprach-Tag |
| `dir` | `'ltr' \| 'rtl'` | Nein | Textrichtung (Standard: `ltr`) |

### `defaultLocale` (erforderlich)

Der Standard-Sprachcode. Muss mit einem der Codes im `locales`-Array übereinstimmen.

```javascript
defaultLocale: 'en'
```

### `autoDetect`

Aktiviert die automatische Erkennung der Browsersprache beim ersten Besuch.

- **Typ:** `boolean`
- **Standard:** `true`

### `localeSuffixPattern`

Das Muster für Sprachsuffixe in Dateinamen.

- **Typ:** `string`
- **Standard:** `'-{locale}'`

### `rootDefaultLocale`

Stellt die Standardsprache unter dem Stammpfad (`/`) statt `/{locale}/` bereit.

- **Typ:** `boolean`
- **Standard:** `false`

### `storageKey`

Schlüssel zum Speichern der Spracheinstellung in localStorage/Cookies.

- **Typ:** `string`
- **Standard:** `'preferred-locale'`

### `storageType`

Wo die Spracheinstellung gespeichert wird.

- **Typ:** `'localStorage' | 'cookie' | 'both'`
- **Standard:** `'both'`
