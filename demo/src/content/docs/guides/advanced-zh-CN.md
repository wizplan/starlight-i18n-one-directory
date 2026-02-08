---
title: 高级指南
description: 插件的高级配置选项。
---

## RTL 语言支持

在语言配置中添加 `dir: 'rtl'`：

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

页面布局会自动调整为从右到左的方向。

## 带连字符的语言代码

完全支持 `zh-CN`、`pt-BR`、`es-419` 等带连字符的语言代码。加载器会按长度降序排列语言代码以确保正确匹配。

## 回退行为

在此演示中，API 参考页面仅有英文版本。切换到其他语言时仍会显示英文内容——这就是回退系统的工作方式。

## 自定义后缀模式

默认后缀模式为 `-{locale}`。您可以自定义：

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // 例如: getting-started.zh-CN.md
})
```
