---
title: Bienvenue sur i18n One Directory
description: Un plugin Starlight pour l'i18n dans un seul répertoire utilisant des suffixes de noms de fichiers.
---

## Qu'est-ce que c'est ?

**starlight-i18n-one-directory** est un plugin Astro Starlight qui permet l'internationalisation en utilisant des suffixes de noms de fichiers au lieu de sous-répertoires par langue.

### Approche traditionnelle (basée sur les répertoires)
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### Notre approche (basée sur les suffixes)
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## Fonctionnalités

- **Répertoire unique** — Toutes les traductions côte à côte
- **Suffixes de fichiers** — Convention simple `-{locale}`
- **Support RTL** — Arabe, hébreu et plus
- **Repli** — Les traductions manquantes utilisent la langue par défaut
- **Sélecteur de langue** — Composant de sélection intégré
- **Détection du navigateur** — Détection automatique de la langue préférée
