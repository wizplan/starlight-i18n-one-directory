---
title: 설정
description: starlight-i18n-one-directory의 전체 설정 레퍼런스입니다.
---

## 플러그인 옵션

### `locales` (필수)

로케일 설정 배열입니다. 각 로케일 객체는 다음 속성을 가집니다:

| 속성 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `code` | `string` | 예 | 로케일 코드 (예: `en`, `ko`, `zh-CN`) |
| `label` | `string` | 예 | 표시 이름 (예: `English`, `한국어`) |
| `lang` | `string` | 아니오 | BCP-47 언어 태그 |
| `dir` | `'ltr' \| 'rtl'` | 아니오 | 텍스트 방향 (기본값: `ltr`) |

### `defaultLocale` (필수)

기본 로케일 코드입니다. `locales` 배열의 코드 중 하나와 일치해야 합니다.

```javascript
defaultLocale: 'en'
```

### `autoDetect`

첫 방문 시 브라우저 언어 자동 감지를 활성화합니다.

- **타입:** `boolean`
- **기본값:** `true`

### `localeSuffixPattern`

파일명에서 로케일 접미어에 사용되는 패턴입니다.

- **타입:** `string`
- **기본값:** `'-{locale}'`

### `rootDefaultLocale`

기본 로케일을 `/{locale}/` 대신 루트 경로(`/`)에서 제공합니다.

- **타입:** `boolean`
- **기본값:** `false`

### `storageKey`

localStorage/쿠키에 로케일 선호도를 저장하는 데 사용되는 키입니다.

- **타입:** `string`
- **기본값:** `'preferred-locale'`

### `storageType`

로케일 선호도를 저장할 위치입니다.

- **타입:** `'localStorage' | 'cookie' | 'both'`
- **기본값:** `'both'`
