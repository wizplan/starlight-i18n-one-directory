---
title: 欢迎使用 i18n One Directory
description: 使用文件名后缀实现单目录 i18n 的 Starlight 插件。
---

## 这是什么？

**starlight-i18n-one-directory** 是一个 Astro Starlight 插件，使用文件名后缀代替基于语言的子目录来实现国际化。

### 传统方式（目录结构）
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### 我们的方式（后缀方式）
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## 主要特性

- **单目录** — 所有翻译并排放置
- **文件名后缀** — 简单的 `-{locale}` 命名规则
- **RTL 支持** — 阿拉伯语、希伯来语等
- **回退** — 缺失的翻译回退到默认语言
- **语言切换** — 内置语言选择组件
- **浏览器检测** — 首次访问时自动检测首选语言
