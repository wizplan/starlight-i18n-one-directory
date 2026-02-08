---
title: Guía avanzada
description: Opciones de configuración avanzadas del plugin.
---

## Soporte de idiomas RTL

Añade `dir: 'rtl'` a la configuración del idioma:

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

El diseño de la página se ajustará automáticamente de derecha a izquierda.

## Códigos de idioma con guiones

Se soportan completamente códigos como `zh-CN`, `pt-BR`, `es-419`. El cargador ordena los códigos por longitud (más largos primero) para una coincidencia correcta.

## Comportamiento de respaldo

En esta demostración, la página de referencia de API solo existe en inglés. Al cambiar a otro idioma, se mostrará el contenido en inglés — así funciona el sistema de respaldo.

## Patrón de sufijo personalizado

El patrón de sufijo predeterminado es `-{locale}`. Puedes personalizarlo:

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // ej: getting-started.es.md
})
```
