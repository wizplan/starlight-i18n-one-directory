---
title: Welcome to i18n One Directory
description: A Starlight plugin for single-directory i18n using filename suffixes.
---

## What is this?

**starlight-i18n-one-directory** is an Astro Starlight plugin that enables internationalization using filename suffixes instead of locale-based subdirectories.

### Traditional approach (directory-based)
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### Our approach (suffix-based)
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## Features

- **Single directory** — All translations live side by side
- **Filename suffixes** — Simple `-{locale}` naming convention
- **RTL support** — Arabic, Hebrew, Persian and more
- **Fallback** — Missing translations fall back to the default locale
- **Language switcher** — Built-in language selection component
- **Browser detection** — Auto-detect preferred language on first visit
