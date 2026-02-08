---
title: البدء السريع
description: كيفية إعداد starlight-i18n-one-directory في مشروعك.
---

## التثبيت

```bash
npm install starlight-i18n-one-directory
```

## الإعداد

أضف الإضافة إلى ملف `astro.config.mjs`:

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ar', label: 'العربية', dir: 'rtl' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## إنشاء المحتوى

سمِّ ملفاتك بلاحقات اللغة:

```
src/content/docs/
├── index-en.md
├── index-ar.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-ar.md
```

## سلوك الرجوع

عندما تكون الترجمة مفقودة، تعرض الإضافة تلقائياً محتوى اللغة الافتراضية.
