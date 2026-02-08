---
title: はじめに
description: starlight-i18n-one-directoryをプロジェクトにセットアップする方法です。
---

## インストール

```bash
npm install starlight-i18n-one-directory
```

## 設定

`astro.config.mjs`にプラグインを追加します：

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ja', label: '日本語' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## コンテンツの作成

ファイル名にロケールサフィックスを付けます：

```
src/content/docs/
├── index-en.md
├── index-ja.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-ja.md
```

## フォールバック動作

翻訳がない場合、プラグインは自動的にデフォルトロケールのコンテンツを表示します。例えば、**上級ガイド**ページは英語のみ存在し、他の言語では英語版が表示されます。
