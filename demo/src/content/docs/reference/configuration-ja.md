---
title: 設定
description: starlight-i18n-one-directoryの設定リファレンスです。
---

## プラグインオプション

### `locales`（必須）

ロケール設定の配列です。各ロケールオブジェクトには以下のプロパティがあります：

| プロパティ | 型 | 必須 | 説明 |
|-----------|------|------|------|
| `code` | `string` | はい | ロケールコード（例：`en`、`ko`、`zh-CN`） |
| `label` | `string` | はい | 表示名（例：`English`、`한국어`） |
| `lang` | `string` | いいえ | BCP-47言語タグ |
| `dir` | `'ltr' \| 'rtl'` | いいえ | テキスト方向（デフォルト：`ltr`） |

### `defaultLocale`（必須）

デフォルトのロケールコードです。`locales`配列のコードの1つと一致する必要があります。

```javascript
defaultLocale: 'en'
```

### `autoDetect`

初回訪問時にブラウザの言語を自動検出します。

- **型：** `boolean`
- **デフォルト：** `true`

### `localeSuffixPattern`

ファイル名のロケールサフィックスに使用するパターンです。

- **型：** `string`
- **デフォルト：** `'-{locale}'`

### `rootDefaultLocale`

デフォルトロケールを`/{locale}/`の代わりにルートパス（`/`）で提供します。

- **型：** `boolean`
- **デフォルト：** `false`

### `storageKey`

localStorage/Cookieにロケール設定を保存するためのキーです。

- **型：** `string`
- **デフォルト：** `'preferred-locale'`

### `storageType`

ロケール設定の保存場所です。

- **型：** `'localStorage' | 'cookie' | 'both'`
- **デフォルト：** `'both'`
