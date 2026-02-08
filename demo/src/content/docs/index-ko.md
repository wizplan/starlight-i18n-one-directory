---
title: i18n One Directory에 오신 것을 환영합니다
description: 파일명 접미어 방식으로 단일 디렉터리 i18n을 지원하는 Starlight 플러그인입니다.
---

## 이것은 무엇인가요?

**starlight-i18n-one-directory**는 로케일별 하위 디렉터리 대신 파일명 접미어를 사용하여 다국어를 지원하는 Astro Starlight 플러그인입니다.

### 기존 방식 (디렉터리 기반)
```
src/content/docs/
├── en/
│   └── getting-started.md
├── ko/
│   └── getting-started.md
└── ja/
    └── getting-started.md
```

### 우리의 방식 (접미어 기반)
```
src/content/docs/
├── getting-started-en.md
├── getting-started-ko.md
└── getting-started-ja.md
```

## 주요 기능

- **단일 디렉터리** — 모든 번역이 나란히 위치
- **파일명 접미어** — 간단한 `-{locale}` 명명 규칙
- **RTL 지원** — 아랍어, 히브리어 등 지원
- **폴백** — 누락된 번역은 기본 로케일로 대체
- **언어 전환** — 내장 언어 선택 컴포넌트
- **브라우저 감지** — 첫 방문 시 선호 언어 자동 감지
