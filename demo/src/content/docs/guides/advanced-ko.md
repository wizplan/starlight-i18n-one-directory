---
title: 고급 가이드
description: 플러그인의 고급 설정 옵션입니다.
---

## RTL 언어 지원

로케일 설정에 `dir: 'rtl'`을 추가합니다:

```javascript
{ code: 'ar', label: 'العربية', dir: 'rtl' }
```

페이지 레이아웃이 자동으로 오른쪽에서 왼쪽으로 조정됩니다.

## 하이픈 포함 로케일 코드

`zh-CN`, `pt-BR`, `es-419` 같은 하이픈이 포함된 로케일 코드를 완벽하게 지원합니다. 로더는 로케일 코드를 길이순(긴 것부터)으로 정렬하여 올바르게 매칭합니다.

## 폴백 동작

이 데모에서 API Reference 페이지는 영어로만 존재합니다. 다른 언어로 전환해도 영어 내용이 표시됩니다 — 이것이 폴백 시스템입니다.

## 커스텀 접미어 패턴

기본 접미어 패턴은 `-{locale}`입니다. 커스터마이징할 수 있습니다:

```javascript
starlightI18nOneDir({
  localeSuffixPattern: '.{locale}',  // 예: getting-started.ko.md
})
```
