---
title: i18n One Directoryへようこそ
description: ファイル名サフィックスによるシングルディレクトリi18nをサポートするStarlightプラグインです。
---

## これは何ですか？

**starlight-i18n-one-directory**は、ロケール別サブディレクトリの代わりにファイル名サフィックスを使用して多言語をサポートするAstro Starlightプラグインです。

### 従来の方式（ディレクトリベース）
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### 私たちの方式（サフィックスベース）
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## 主な機能

- **シングルディレクトリ** — すべての翻訳が同じ場所に
- **ファイル名サフィックス** — シンプルな`-{locale}`命名規則
- **RTLサポート** — アラビア語、ヘブライ語など
- **フォールバック** — 翻訳がない場合はデフォルトロケールで表示
- **言語切替** — 内蔵言語選択コンポーネント
- **ブラウザ検出** — 初回訪問時に優先言語を自動検出
