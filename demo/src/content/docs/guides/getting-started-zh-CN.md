---
title: 快速入门
description: 了解如何在项目中设置 starlight-i18n-one-directory。
---

## 安装

```bash
npm install starlight-i18n-one-directory
```

## 配置

在 `astro.config.mjs` 中添加插件：

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'zh-CN', label: '简体中文', lang: 'zh-Hans' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## 创建内容

使用语言后缀命名文件：

```
src/content/docs/
├── index-en.md
├── index-zh-CN.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-zh-CN.md
```

## 回退机制

当翻译缺失时，插件会自动显示默认语言的内容。
