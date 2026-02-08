---
title: Willkommen bei i18n One Directory
description: Ein Starlight-Plugin für i18n in einem einzigen Verzeichnis mit Dateinamen-Suffixen.
---

## Was ist das?

**starlight-i18n-one-directory** ist ein Astro Starlight-Plugin, das Internationalisierung durch Dateinamen-Suffixe statt sprachbasierter Unterverzeichnisse ermöglicht.

### Traditioneller Ansatz (verzeichnisbasiert)
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### Unser Ansatz (suffixbasiert)
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## Funktionen

- **Einzelnes Verzeichnis** — Alle Übersetzungen nebeneinander
- **Dateinamen-Suffixe** — Einfache `-{locale}` Namenskonvention
- **RTL-Unterstützung** — Arabisch, Hebräisch und mehr
- **Fallback** — Fehlende Übersetzungen verwenden die Standardsprache
- **Sprachauswahl** — Integrierte Sprachauswahlkomponente
- **Browser-Erkennung** — Automatische Erkennung der bevorzugten Sprache
