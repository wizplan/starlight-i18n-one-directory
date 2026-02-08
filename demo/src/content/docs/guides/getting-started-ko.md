---
title: 시작하기
description: starlight-i18n-one-directory를 프로젝트에 설정하는 방법입니다.
---

## 설치

```bash
npm install starlight-i18n-one-directory
```

## 설정

`astro.config.mjs`에 플러그인을 추가합니다:

```javascript
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ko', label: '한국어' },
          ],
          defaultLocale: 'en',
        }),
      ],
    }),
  ],
});
```

## 콘텐츠 생성

파일명에 로케일 접미어를 붙여 작성합니다:

```
src/content/docs/
├── index-en.md
├── index-ko.md
└── guides/
    ├── getting-started-en.md
    └── getting-started-ko.md
```

## 폴백 동작

번역이 없는 경우, 플러그인이 자동으로 기본 로케일의 콘텐츠를 표시합니다. 예를 들어, **고급 가이드** 페이지는 영어만 존재하며, 다른 언어에서는 영어 버전이 표시됩니다.
