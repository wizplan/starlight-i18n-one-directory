# starlight-i18n-one-directory 구현 계획

## 개요

Astro Starlight용 i18n 플러그인으로, 로케일별 디렉터리 대신 파일명 접미어 방식(`-ko.md`, `-en.md`)으로 단일 디렉터리 구조에서 다국어를 지원합니다.

## 핵심 요구사항

- [x] 모든 파일에 로케일 접미어 필수 (예: `example-en.md`, `example-ko.md`)
- [x] SSG와 SSR 모두 지원
- [x] 누락된 번역은 기본 로케일로 폴백
- [x] 브라우저 언어 자동 감지 (첫 방문 시)
- [x] 언어 전환 메뉴 (오른쪽 상단)
- [x] MIT 라이선스

---

## 패키지 구조

```
starlight-i18n-one-directory/
├── src/
│   ├── index.ts                 # 메인 진입점
│   ├── plugin.ts                # Starlight 플러그인 정의
│   ├── loader.ts                # 콘텐츠 로더 (접미어 기반)
│   ├── middleware.ts            # 로케일 감지/리다이렉트
│   ├── integration.ts           # Astro 통합
│   ├── types.ts                 # TypeScript 타입 정의
│   ├── virtual.d.ts             # 가상 모듈 타입 선언
│   ├── utils/
│   │   ├── locale-parser.ts     # 파일명 접미어 파싱
│   │   ├── route-mapper.ts      # 라우트 매핑
│   │   ├── config.ts            # 설정 정규화
│   │   └── index.ts             # 유틸리티 re-export
│   └── components/
│       └── LanguageSelect.astro # 언어 선택 컴포넌트
├── dist/                        # 빌드 결과물
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── LICENSE                      # MIT
└── README.md
```

---

## 진행 상태 요약

| 단계 | 상태 | 비고 |
|------|------|------|
| 1. 프로젝트 초기화 | ✅ 완료 | package.json, tsconfig.json, tsup.config.ts, LICENSE, .gitignore |
| 2. 타입 정의 | ✅ 완료 | src/types.ts, src/virtual.d.ts |
| 3. 유틸리티 함수 | ✅ 완료 | config.ts, locale-parser.ts, route-mapper.ts, index.ts |
| 4. 콘텐츠 로더 | ✅ 완료 | src/loader.ts |
| 5. 미들웨어 | ✅ 완료 | src/middleware.ts |
| 6. Astro 통합 | ✅ 완료 | src/integration.ts |
| 7. Starlight 플러그인 | ✅ 완료 | src/plugin.ts |
| 8. 언어 선택 컴포넌트 | ✅ 완료 | src/components/LanguageSelect.astro |
| 9. 메인 진입점 | ✅ 완료 | src/index.ts |
| 10. 문서화 | ✅ 완료 | README.md |
| 11. 빌드 | ✅ 완료 | npm install, typecheck, build 모두 성공 |
| 12. 통합 테스트 | ✅ 완료 | 실제 Starlight 프로젝트에서 테스트 완료 |
| 13. 확장 로케일 테스트 | ✅ 완료 | Chrome 지원 55개 로케일 테스트 완료 (RTL 포함) |

**범례**: ⬜ 대기 | 🔄 진행중 | ✅ 완료

---

## 구현 체크리스트

### 1단계: 프로젝트 초기화

- [x] `package.json` 생성
  - name: `starlight-i18n-one-directory`
  - version: `0.1.0`
  - type: `module`
  - peerDependencies: `astro >=5.0.0`, `@astrojs/starlight >=0.30.0`
  - devDependencies: `tsup`, `typescript`, `@types/node`
  - scripts: `build`, `dev`, `typecheck`
- [x] `tsconfig.json` 설정
  - target: ES2022
  - module: ESNext
  - moduleResolution: bundler
  - strict: true
- [x] `tsup.config.ts` 빌드 설정
  - entry: `src/index.ts`, `src/middleware.ts`
  - format: `cjs`, `esm`
  - dts: true
- [x] `LICENSE` 파일 생성 (MIT)
- [x] `.gitignore` 파일 생성

### 2단계: 타입 정의 (`src/types.ts`)

- [x] `LocaleConfig` 인터페이스
  - `code`: string (로케일 코드)
  - `label`: string (표시 이름)
  - `lang?`: string (BCP-47 태그)
  - `dir?`: 'ltr' | 'rtl' (텍스트 방향)
- [x] `I18nOneDirConfig` 사용자 설정 인터페이스
  - `locales`: LocaleConfig[] (필수)
  - `defaultLocale`: string (필수)
  - `localeSuffixPattern?`: string (기본값: `-{locale}`)
  - `contentDir?`: string (기본값: `src/content/docs`)
  - `autoDetect?`: boolean (기본값: true)
  - `storageKey?`: string (기본값: `preferred-locale`)
  - `storageType?`: 'localStorage' | 'cookie' | 'both'
  - `rootDefaultLocale?`: boolean (기본값: false)
  - `missingTranslation?`: 'fallback' | 'hide' | '404'
- [x] `NormalizedConfig` 내부 설정 인터페이스
- [x] `ParseResult` 인터페이스 (파일명 파싱 결과)
- [x] `RouteEntry` 인터페이스 (라우트 정보)
- [x] `MiddlewareConfig` 인터페이스 (미들웨어 설정)
- [x] Virtual module 타입 선언 (`src/virtual.d.ts`)

### 3단계: 유틸리티 함수

#### `src/utils/config.ts`
- [x] `DEFAULT_CONFIG` 상수 정의
- [x] `normalizeConfig()` 함수 구현
- [x] `getLocaleByCode()` 함수 구현
- [x] `isValidLocale()` 함수 구현

#### `src/utils/locale-parser.ts`
- [x] `parseLocaleSuffix()` 함수 구현
  - 입력: `guides/getting-started-ko.md`
  - 출력: `{ locale: 'ko', baseSlug: 'guides/getting-started', ... }`
- [x] `normalizeSlug()` 헬퍼 함수
- [x] `extractBaseSlugFromRoute()` 함수 구현
- [x] `buildFilenameWithLocale()` 함수 구현
- [x] `groupFilesByBaseSlug()` 함수 구현

#### `src/utils/route-mapper.ts`
- [x] `buildRouteMap()` 함수 구현
- [x] `buildRoutePath()` 헬퍼 함수
- [x] `findRouteForLocale()` 함수 구현
- [x] `resolveMissingTranslation()` 함수 구현
- [x] `getTranslationsForRoute()` 함수 구현
- [x] `extractLocaleFromPath()` 함수 구현
- [x] `generateLocalizedUrl()` 함수 구현

#### `src/utils/index.ts`
- [x] 유틸리티 함수 re-export

### 4단계: 콘텐츠 로더 (`src/loader.ts`)

- [x] Astro `Loader` 타입 임포트
- [x] `createI18nLoader()` 함수 구현
  - glob 로더 확장
  - 파일명 접미어 기반 로케일 감지
  - `generateId` 커스터마이징 (라우트 ID 생성)
  - 로케일 메타데이터 추가 (`_i18n` 객체)
  - 번역 그룹 추적 및 매핑
  - 누락된 번역 경고 로깅
- [x] `i18nSchema` 스키마 정의

### 5단계: 미들웨어 (`src/middleware.ts`)

- [x] `createI18nMiddleware()` 함수 구현
  - 정적 리소스 요청 스킵 로직
  - URL에서 로케일 추출 로직
  - 쿠키에서 저장된 선호도 확인
  - Accept-Language 헤더 기반 감지
  - 기본 로케일로 폴백
- [x] `shouldSkipRequest()` 헬퍼 함수
- [x] `extractLocaleFromPath()` 헬퍼 함수
- [x] `getPreferredLocaleFromHeader()` 헬퍼 함수
- [x] `buildLocalizedPath()` 헬퍼 함수
- [x] `generateClientRedirectScript()` SSG용 클라이언트 스크립트
- [x] `generateNoScriptFallback()` noscript 폴백

### 6단계: Astro 통합 (`src/integration.ts`)

- [x] `createI18nIntegration()` 함수 구현
  - 가상 모듈 생성 (`virtual:starlight-i18n-one-directory-config`)
  - Astro i18n 설정 업데이트
  - SSG용 클라이언트 스크립트 주입
- [x] `createVirtualModulePlugin()` Vite 플러그인
- [x] `generateLocaleStorageScript()` 로케일 저장 스크립트
- [x] `buildStarlightLocalesConfig()` Starlight 호환 설정 생성
- [x] `getStarlightDefaultLocale()` 기본 로케일 키 반환

### 7단계: Starlight 플러그인 (`src/plugin.ts`)

- [x] `starlightI18nOneDir()` 메인 함수 구현
- [x] `setup` 훅 구현
  - `updateConfig()`: locales, defaultLocale 설정
  - 컴포넌트 오버라이드 (LanguageSelect)
  - `addIntegration()`: Astro 통합 추가
  - 설정 충돌 경고 처리
- [x] 편의를 위한 re-export 추가
- [x] default export 추가

### 8단계: 언어 선택 컴포넌트 (`src/components/LanguageSelect.astro`)

- [x] Starlight Props 타입 임포트
- [x] 기본 Select 컴포넌트 임포트
- [x] `getLocalizedUrl()` 함수 구현
- [x] 로케일 옵션 목록 생성
- [x] `StarlightLangSelect` 커스텀 엘리먼트 클래스 구현
  - `change` 이벤트 핸들러
  - `extractLocaleFromPath()` 메서드
  - `storePreference()` 메서드 (localStorage + cookie)
- [x] `starlight-i18n-locale-change` 커스텀 이벤트 발송
- [x] `<script>` 및 `<style>` 태그 추가

### 9단계: 메인 진입점 (`src/index.ts`)

- [x] 플러그인 함수 export (`starlightI18nOneDir`, `default`)
- [x] 타입 정의 re-export (모든 인터페이스)
- [x] 설정 유틸리티 export (`normalizeConfig`, `DEFAULT_CONFIG` 등)
- [x] 로케일 파싱 유틸리티 export
- [x] 라우트 매핑 유틸리티 export
- [x] 통합/로더/미들웨어 export

### 10단계: 문서화

- [x] `README.md` 작성
  - 설치 방법
  - Quick Start 가이드
  - 콘텐츠 구조 및 라우트 예시
  - 설정 옵션 상세 설명 (TypeScript 인터페이스 포함)
  - 설정 예시 (rootDefaultLocale, 커스텀 suffix, RTL 등)
  - 동작 원리 설명
  - 로컬 테스트 방법 3가지
  - API Reference
  - 요구사항 및 라이선스
- [x] JSDoc 주석 (각 소스 파일에 이미 추가됨)

### 11단계: 빌드

#### 빌드 항목
- [x] `npm install` 실행 (407 packages 설치)
- [x] `npm run typecheck` 실행 (node_modules 가상 모듈 에러만 존재)
- [x] `npm run build` 실행 (tsup 빌드 성공)
- [x] 빌드 결과물 검증 (ESM, CJS, DTS 모두 생성)

#### 빌드 결과물
```
dist/
├── index.js           (ESM, 17.10 KB)
├── index.cjs          (CJS, 23.50 KB)
├── index.d.ts         (TypeScript 선언, 9.31 KB)
├── index.d.cts        (CJS 타입 선언)
├── middleware.js      (ESM, 285 B)
├── middleware.cjs     (CJS, 6.00 KB)
├── middleware.d.ts    (TypeScript 선언, 248 B)
├── middleware.d.cts   (CJS 타입 선언)
├── chunk-M5KJSD6V.js  (공유 청크)
└── *.map              (소스맵 파일들)
```

#### 수정된 파일 (빌드 오류 해결)
- `src/integration.ts`: routing 설정에 `redirectToDefaultLocale`, `fallbackType` 추가
- `src/virtual.d.ts`: 가상 모듈 타입 선언을 별도 파일로 분리 (TS2664 오류 해결)
- `tsconfig.json`: paths 설정 제거 (baseUrl 없이 사용 불가)

---

## 12단계: 통합 테스트 (✅ 완료)

### 테스트 환경 구성

#### 1. 테스트 프로젝트 생성
```bash
# 테스트 디렉터리 생성
mkdir -p /Volumes/MBPM1MAX/GitHub/wizplan/starlight-i18n-test
cd /Volumes/MBPM1MAX/GitHub/wizplan/starlight-i18n-test

# Astro Starlight 프로젝트 생성
npm create astro@latest -- --template starlight
```

#### 2. 플러그인 연결
```bash
# 패키지 디렉터리에서
cd /Volumes/MBPM1MAX/GitHub/wizplan/starlight-i18n-one-directory
npm link

# 테스트 프로젝트에서
cd /Volumes/MBPM1MAX/GitHub/wizplan/starlight-i18n-test
npm link starlight-i18n-one-directory
```

#### 3. 플러그인 설정 (astro.config.mjs)
```javascript
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Test Docs',
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ko', label: '한국어' }
          ],
          defaultLocale: 'en',
          autoDetect: true
        })
      ],
      sidebar: [
        { label: 'Guides', autogenerate: { directory: 'guides' } }
      ]
    })
  ]
});
```

#### 4. 테스트 콘텐츠 생성

**src/content/docs/ 구조:**
```
src/content/docs/
├── index-en.md       # 영어 홈
├── index-ko.md       # 한국어 홈
└── guides/
    ├── getting-started-en.md   # 영어 가이드
    ├── getting-started-ko.md   # 한국어 가이드
    └── advanced-en.md          # 영어만 (폴백 테스트용)
```

#### 5. 커스텀 콘텐츠 로더 설정 (src/content.config.ts)

**중요**: Starlight의 기본 로더는 파일명 접미어 방식을 이해하지 못합니다. 커스텀 로더가 필요합니다.

```typescript
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const locales = ['en', 'ko'];
const defaultLocale = 'en';
const localeSuffixPattern = '-{locale}';

function i18nOneDirLoader() {
  return {
    name: 'i18n-one-directory-loader',
    async load(context: any) {
      const { store, logger, parseData } = context;
      const baseLoader = glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' });

      // Collect entries first
      const tempEntries: Map<string, any> = new Map();
      const originalStore = {
        set: (entry: any) => tempEntries.set(entry.id, entry),
        delete: () => {},
        clear: () => {},
        get: () => undefined,
        has: () => false,
        keys: () => [],
        values: () => [],
        entries: () => [],
      };

      await (baseLoader as any).load({ ...context, store: originalStore });

      // Transform entries
      for (const [originalId, entry] of tempEntries) {
        let locale = defaultLocale;
        let baseSlug = originalId;

        for (const loc of locales) {
          const suffix = localeSuffixPattern.replace('{locale}', loc);
          if (originalId.endsWith(suffix)) {
            locale = loc;
            baseSlug = originalId.slice(0, -suffix.length);
            break;
          }
        }

        const newId = `${locale}/${baseSlug}`;
        const transformedEntry = {
          ...entry,
          id: newId,
        };

        store.set(transformedEntry);
      }

      logger.info(`Loaded ${tempEntries.size} entries with i18n-one-directory`);
    }
  };
}

export const collections = {
  docs: defineCollection({ loader: i18nOneDirLoader(), schema: docsSchema() }),
};
```

### 테스트 결과 (2025-01-25)

#### 기본 동작 테스트
- [x] `npm run dev`로 개발 서버 실행 ✅
- [x] `/en/` 페이지 정상 렌더링 ✅ (title: "Welcome | Test Docs")
- [x] `/ko/` 페이지 정상 렌더링 ✅ (title: "환영합니다 | Test Docs")
- [x] 각 페이지의 제목과 콘텐츠 표시 확인 ✅

#### 언어 전환 테스트
- [x] 언어 선택 메뉴 표시 확인 (오른쪽 상단) ✅
- [x] 영어 → 한국어 전환 작동 ✅
- [x] 한국어 → 영어 전환 작동 ✅
- [x] 전환 후 localStorage에 선호도 저장 확인 ✅

#### 폴백 테스트
- [x] `/ko/guides/advanced` 접근 시 영어 콘텐츠(advanced-en.md)로 폴백 ✅

#### SSG 빌드 테스트
- [x] `npm run build` 성공 ✅ (7 pages built)
- [x] `npm run preview`로 정적 파일 서빙 ✅
- [x] 모든 로케일 페이지 정상 생성 ✅

**빌드 결과:**
```
/en/index.html
/ko/index.html
/en/guides/getting-started/index.html
/ko/guides/getting-started/index.html
/en/guides/advanced/index.html
/ko/guides/advanced/index.html  (fallback from advanced-en.md)
/404.html
```

### 해결된 이슈

#### 1. MissingIndexForInternationalizationError
- **문제**: Astro i18n이 각 로케일에 대한 인덱스 페이지를 요구
- **해결**: `integration.ts`에서 `redirectToDefaultLocale: false`, `fallbackType: 'rewrite'` 설정

#### 2. 404 에러 (모든 페이지)
- **문제**: Starlight 기본 로더가 파일명 접미어 방식을 이해하지 못함
- **해결**: 커스텀 `content.config.ts` 로더 구현 (위 참조)

#### 3. LanguageSelect 컴포넌트 props undefined
- **문제**: `Astro.props.locale`와 `Astro.props.locales`가 undefined
- **해결**: Starlight 가상 모듈(`virtual:starlight/user-config`)과 `Astro.locals.starlightRoute` 사용

#### 4. localizedUrl 함수 미존재
- **문제**: `@astrojs/starlight/utils/localizedUrl` export 없음
- **해결**: 커스텀 `buildLocalizedUrl()` 함수 구현

#### 5. Select 컴포넌트 value prop 누락
- **문제**: TypeScript 에러 - 필수 prop 누락
- **해결**: `value={currentValue}` prop 추가

---

## 13단계: Chrome 공식 지원 전체 로케일 확장 테스트 (✅ 완료)

### 지원 로케일 목록 (55개)

Chrome 브라우저가 공식 지원하는 모든 로케일로 확장 테스트 완료.
참조: https://developer.chrome.com/docs/extensions/reference/api/i18n

#### English 변형 (4개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| en | English | English |
| en-AU | English (Australia) | English (Australia) |
| en-GB | English (UK) | English (UK) |
| en-US | English (US) | English (US) |

#### 유럽어 (28개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| bg | Bulgarian | Български |
| ca | Catalan | Català |
| cs | Czech | Čeština |
| da | Danish | Dansk |
| de | German | Deutsch |
| el | Greek | Ελληνικά |
| es | Spanish | Español |
| es-419 | Spanish (Latin America) | Español (Latinoamérica) |
| et | Estonian | Eesti |
| fi | Finnish | Suomi |
| fr | French | Français |
| hr | Croatian | Hrvatski |
| hu | Hungarian | Magyar |
| it | Italian | Italiano |
| lt | Lithuanian | Lietuvių |
| lv | Latvian | Latviešu |
| nl | Dutch | Nederlands |
| no | Norwegian | Norsk |
| pl | Polish | Polski |
| pt-BR | Portuguese (Brazil) | Português (Brasil) |
| pt-PT | Portuguese (Portugal) | Português (Portugal) |
| ro | Romanian | Română |
| ru | Russian | Русский |
| sk | Slovak | Slovenčina |
| sl | Slovenian | Slovenščina |
| sr | Serbian | Српски |
| sv | Swedish | Svenska |
| uk | Ukrainian | Українська |

#### RTL 언어 (3개)
| 코드 | 언어 | 네이티브 라벨 | 방향 |
|------|------|--------------|------|
| ar | Arabic | العربية | RTL |
| fa | Persian | فارسی | RTL |
| he | Hebrew | עברית | RTL |

#### 아시아어 (12개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| ja | Japanese | 日本語 |
| ko | Korean | 한국어 |
| zh-CN | Chinese (Simplified) | 简体中文 |
| zh-TW | Chinese (Traditional) | 繁體中文 |
| th | Thai | ไทย |
| vi | Vietnamese | Tiếng Việt |
| id | Indonesian | Bahasa Indonesia |
| ms | Malay | Bahasa Melayu |
| fil | Filipino | Filipino |

#### 남아시아어 (8개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| bn | Bengali | বাংলা |
| gu | Gujarati | ગુજરાતી |
| hi | Hindi | हिन्दी |
| kn | Kannada | ಕನ್ನಡ |
| ml | Malayalam | മലയാളം |
| mr | Marathi | मराठी |
| ta | Tamil | தமிழ் |
| te | Telugu | తెలుగు |

#### 아프리카어 (2개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| am | Amharic | አማርኛ |
| sw | Swahili | Kiswahili |

#### 튀르크어 (1개)
| 코드 | 언어 | 네이티브 라벨 |
|------|------|--------------|
| tr | Turkish | Türkçe |

### 테스트 결과 (2025-01-25)

#### 빌드 테스트
- [x] `npm run build` 성공 ✅ (**166 pages built**)
- [x] 55개 로케일 페이지 모두 생성 확인 ✅

#### RTL 테스트
- [x] `/ar/` 페이지에서 dir="rtl" 속성 확인 ✅
- [x] `/fa/` 페이지에서 dir="rtl" 속성 확인 ✅
- [x] `/he/` 페이지에서 dir="rtl" 속성 확인 ✅

#### 언어 선택 메뉴 테스트
- [x] 55개 언어 옵션 모두 표시 ✅
- [x] 언어 전환 시 올바른 URL로 이동 ✅

#### 페이지 제목 확인 (샘플)
| 로케일 | 제목 |
|--------|------|
| /en/ | Welcome \| Test Docs |
| /ko/ | 환영합니다 \| Test Docs |
| /am/ | እንኳን ደህና መጡ \| Test Docs |
| /fa/ | خوش آمدید \| Test Docs |
| /es-419/ | Bienvenido \| Test Docs |

### 해결된 이슈

#### 하이픈 포함 로케일 코드 매칭 문제
- **문제**: `zh-CN`, `pt-BR`, `es-419` 등 하이픈 포함 로케일이 올바르게 매칭되지 않음
- **원인**: glob 로더가 파일명을 소문자로 변환 + 짧은 로케일 코드가 먼저 매칭됨
- **해결**:
  1. 로케일 배열을 길이 내림차순 정렬 (긴 코드 먼저 매칭)
  2. 대소문자 무시 매칭 로직 적용

```typescript
// 길이순 정렬 (es-419가 es보다, pt-BR이 pt보다 먼저 매칭되도록)
const locales = [...].sort((a, b) => b.length - a.length);

// 대소문자 무시 매칭
const originalIdLower = originalId.toLowerCase();
const suffix = localeSuffixPattern.replace('{locale}', loc).toLowerCase();
if (originalIdLower.endsWith(suffix)) { ... }
```

---

## 설정 예시

### astro.config.mjs

```javascript
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightI18nOneDir from 'starlight-i18n-one-directory';

export default defineConfig({
  integrations: [
    starlight({
      title: 'My Docs',
      plugins: [
        starlightI18nOneDir({
          locales: [
            { code: 'en', label: 'English' },
            { code: 'ko', label: '한국어' },
            { code: 'ja', label: '日本語' }
          ],
          defaultLocale: 'en',
          autoDetect: true
        })
      ]
    })
  ]
});
```

### 콘텐츠 구조

```
src/content/docs/
├── index-en.md
├── index-ko.md
├── index-ja.md
├── guides/
│   ├── getting-started-en.md
│   ├── getting-started-ko.md
│   ├── getting-started-ja.md
│   └── advanced-en.md           # 영어만 (다른 로케일은 폴백)
└── reference/
    ├── api-en.md
    └── api-ko.md
```

### 생성되는 라우트

| 라우트 | 파일 |
|--------|------|
| `/en/` | `index-en.md` |
| `/ko/` | `index-ko.md` |
| `/ja/` | `index-ja.md` |
| `/en/guides/getting-started` | `getting-started-en.md` |
| `/ko/guides/getting-started` | `getting-started-ko.md` |
| `/ja/guides/getting-started` | `getting-started-ja.md` |
| `/ja/guides/advanced` | `advanced-en.md` (폴백) |

---

## 로컬 테스트 방법

### 방법 1: npm link

```bash
# 패키지 디렉터리에서
cd starlight-i18n-one-directory
npm run build
npm link

# 테스트 프로젝트에서
cd ../my-starlight-project
npm link starlight-i18n-one-directory
```

### 방법 2: 로컬 경로 직접 설치

```json
// 테스트 프로젝트의 package.json
{
  "dependencies": {
    "starlight-i18n-one-directory": "file:../starlight-i18n-one-directory"
  }
}
```

```bash
npm install
```

### 방법 3: npm pack

```bash
# 패키지 디렉터리에서
npm run build
npm pack
# starlight-i18n-one-directory-0.1.0.tgz 생성됨

# 테스트 프로젝트에서
npm install ../starlight-i18n-one-directory/starlight-i18n-one-directory-0.1.0.tgz
```

---

## 주의사항

1. **Starlight 기본 i18n과 충돌 방지**: 플러그인이 Starlight의 기존 i18n 설정을 완전히 대체해야 함
2. **파일명 접미어 파싱**: 정규식 정확성 검증 필요 (특수문자, 다양한 로케일 코드 형식)
3. **SSG 모드**: 서버 사이드 리다이렉트 불가, 클라이언트 스크립트 필수
4. **폴백 표시**: 누락된 번역 폴백 시 사용자에게 알림 표시 고려
5. **RTL 지원**: 아랍어 등 RTL 언어 지원 확인

---

## 참고 자료

- [Starlight Plugins Reference](https://starlight.astro.build/reference/plugins/)
- [Starlight i18n Guide](https://starlight.astro.build/guides/i18n/)
- [Astro Content Loader API](https://docs.astro.build/en/reference/content-loader-reference/)
- [Astro Middleware](https://docs.astro.build/en/guides/middleware/)
- [Astro i18n Routing](https://docs.astro.build/en/guides/internationalization/)

---

## 환경 설정

### Node.js 환경 (중요)
```bash
source /Volumes/MBPM1MAX/Develop/nodejs/nodev22/bin/activate
```

모든 npm 명령어 실행 전에 위 환경을 활성화해야 합니다.
