---
title: Guide avancé
description: Options de configuration avancées du plugin.
---

## Support des langues RTL

Ajoutez `dir: 'rtl'` à la configuration de la langue :

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

La mise en page s'ajustera automatiquement de droite à gauche.

## Codes de langue avec tirets

Les codes comme `zh-CN`, `pt-BR`, `es-419` sont entièrement supportés. Le chargeur trie les codes par longueur (les plus longs d'abord) pour une correspondance correcte.

## Comportement de repli

Dans cette démo, la page de référence API n'existe qu'en anglais. En changeant de langue, le contenu anglais sera affiché — c'est le système de repli en action.

## Modèle de suffixe personnalisé

Le modèle de suffixe par défaut est `-{locale}`. Vous pouvez le personnaliser :

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // ex: getting-started.fr.md
})
```
