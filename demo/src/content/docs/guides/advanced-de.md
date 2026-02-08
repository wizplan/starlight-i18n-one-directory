---
title: Fortgeschrittener Leitfaden
description: Erweiterte Konfigurationsoptionen des Plugins.
---

## RTL-Sprachunterstützung

Fügen Sie `dir: 'rtl'` zur Sprachkonfiguration hinzu:

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

Das Seitenlayout wird automatisch von rechts nach links angepasst.

## Locale-Codes mit Bindestrichen

Codes wie `zh-CN`, `pt-BR`, `es-419` werden vollständig unterstützt. Der Loader sortiert die Codes nach Länge (längste zuerst) für korrekte Zuordnung.

## Fallback-Verhalten

In dieser Demo existiert die API-Referenzseite nur auf Englisch. Beim Wechsel zu einer anderen Sprache wird der englische Inhalt angezeigt — so funktioniert das Fallback-System.

## Benutzerdefiniertes Suffix-Muster

Das Standard-Suffix-Muster ist `-{locale}`. Sie können es anpassen:

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // z.B.: getting-started.de.md
})
```
