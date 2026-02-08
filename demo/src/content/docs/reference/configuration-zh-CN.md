---
title: 配置
description: starlight-i18n-one-directory 的完整配置参考。
---

## 插件选项

### `locales`（必填）

语言配置数组。每个语言对象具有以下属性：

| 属性 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `code` | `string` | 是 | 语言代码（如 `en`、`ko`、`zh-CN`） |
| `label` | `string` | 是 | 显示名称（如 `English`、`한국어`） |
| `lang` | `string` | 否 | BCP-47 语言标签 |
| `dir` | `'ltr' \| 'rtl'` | 否 | 文字方向（默认：`ltr`） |

### `defaultLocale`（必填）

默认语言代码。必须与 `locales` 数组中的某个代码匹配。

```javascript
defaultLocale: 'en'
```

### `autoDetect`

首次访问时启用浏览器语言自动检测。

- **类型：** `boolean`
- **默认值：** `true`

### `localeSuffixPattern`

文件名中语言后缀使用的模式。

- **类型：** `string`
- **默认值：** `'-{locale}'`

### `rootDefaultLocale`

在根路径（`/`）而非 `/{locale}/` 提供默认语言。

- **类型：** `boolean`
- **默认值：** `false`

### `storageKey`

用于在 localStorage/Cookie 中存储语言偏好的键名。

- **类型：** `string`
- **默认值：** `'preferred-locale'`

### `storageType`

语言偏好的存储位置。

- **类型：** `'localStorage' | 'cookie' | 'both'`
- **默认值：** `'both'`
