---
title: Advanced Guide
description: Advanced configuration options for the plugin.
---

## RTL Language Support

Add `dir: 'rtl'` to your locale configuration:

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

The page layout will automatically adjust for right-to-left text direction.

## Hyphenated Locale Codes

Locale codes with hyphens (like `zh-CN`, `pt-BR`, `es-419`) are fully supported. The loader sorts locale codes by length (longest first) to ensure correct matching.

## Fallback Demonstration

This page only exists in English (`advanced-en.md`). If you switch to another language, you'll still see this English content — that's the fallback system in action.

## Custom Suffix Pattern

By default, the suffix pattern is `-{locale}`. You can customize it:

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // e.g., getting-started.ko.md
})
```
