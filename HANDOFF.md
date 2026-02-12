# Resolve 프로젝트 핸드오프 문서

> 이 문서는 프로젝트 초기 설정 과정에서의 대화 내용, 계획, 실행 내역을
> 기록합니다.

## 프로젝트 개요

**Resolve**는 GitHub PR(Pull Request)에서 해결되지 않은(unresolved)
conversation을 추적하고 관리하는 서비스입니다.

### 핵심 기능 (계획)

- GitHub OAuth를 통한 인증
- 사용자의 저장소 목록 조회
- PR별 미해결 conversation 수 표시
- 미해결 conversation 상세 보기 및 관리

---

## 기술 스택 결정 과정

### 사용자 요청

사용자가 요청한 기술 스택:

- **코어**: TypeScript, React, Next.js
- **상태관리**: TanStack Query, Jotai
- **스타일링**: Emotion
- **패키지 매니저**: Yarn Berry 또는 PNPM
- **빌드**: Vite, ESBuild, SWC
- **CI/CD**: GitHub Actions, CircleCI

### 논의 및 결정

1. **빌드 시스템**: Next.js는 자체 빌드 시스템(Turbopack + SWC)을 사용하므로
   Vite와 함께 사용하기 어려움
   - **결정**: Next.js (Turbopack + SWC) 사용

2. **패키지 매니저**: Yarn Berry vs PNPM
   - **결정**: pnpm (빠른 설치 속도, 효율적인 디스크 사용)

3. **CI/CD**: GitHub Actions vs CircleCI
   - **결정**: GitHub Actions (GitHub과 긴밀한 통합, 무료 사용량 충분)

4. **배포 플랫폼**: Vercel vs Cloudflare Pages vs AWS Amplify
   - **결정**: Vercel (Next.js 최적화, Preview 배포 자동화)

5. **데이터베이스**: 필요 여부
   - **결정**: 현재 불필요 (JWT 세션 기반으로 시작, 나중에 필요시 추가)

### 최종 기술 스택

| 영역          | 선택                                       |
| ------------- | ------------------------------------------ |
| 코어          | Next.js 16 (App Router, Turbopack, SWC)    |
| 언어          | TypeScript 5.9                             |
| UI            | React 19                                   |
| 상태관리      | TanStack Query (서버) + Jotai (클라이언트) |
| 스타일링      | Emotion                                    |
| 인증          | NextAuth.js v5 (beta)                      |
| GitHub API    | @octokit/graphql, graphql-request          |
| 패키지 매니저 | pnpm 10                                    |
| CI/CD         | GitHub Actions                             |
| 배포          | Vercel                                     |
| DB            | 없음 (JWT 세션 기반)                       |

---

## 실행 내역

### 1단계: Next.js 프로젝트 생성

```bash
pnpm create next-app@latest . --typescript --eslint --app --src-dir --import-alias "@/*" --no-tailwind --turbopack --yes
```

### 2단계: 의존성 설치

**핵심 의존성:**

```bash
pnpm add @tanstack/react-query @tanstack/react-query-devtools jotai jotai-tanstack-query
pnpm add @emotion/react @emotion/styled @emotion/cache
pnpm add next-auth@beta
pnpm add @octokit/graphql @octokit/rest graphql graphql-request
pnpm add date-fns zod
```

**개발 의존성:**

```bash
pnpm add -D prettier eslint-config-prettier eslint-plugin-prettier
pnpm add -D husky lint-staged @commitlint/cli @commitlint/config-conventional
pnpm add -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom
```

### 3단계: 폴더 구조 생성

```
src/
├── app/                      # Next.js App Router
│   ├── (auth)/login/         # 로그인 페이지
│   ├── (dashboard)/          # 대시보드 (repos, pulls, settings)
│   ├── api/auth/[...nextauth]/ # NextAuth 핸들러
│   ├── layout.tsx
│   └── page.tsx
├── features/                 # 기능별 모듈
│   ├── auth/                 # 인증 (components, hooks, stores, types)
│   ├── repositories/         # 저장소
│   ├── pull-requests/        # PR
│   └── conversations/        # 미해결 conversation (핵심)
├── components/               # 공용 컴포넌트
│   ├── ui/                   # Button, Card, Input, Modal, Badge, Spinner, Avatar
│   ├── layout/               # Header, Sidebar, Footer, Navigation
│   └── feedback/             # Toast, Alert, ErrorBoundary
├── lib/                      # 라이브러리
│   ├── github/               # GitHub API 클라이언트
│   └── auth/                 # NextAuth 설정
├── providers/                # 전역 Provider
├── stores/                   # 전역 Jotai atoms
├── styles/                   # Emotion 테마, 글로벌 스타일
├── types/                    # 타입 정의
└── constants/                # 상수
```

### 4단계: 설정 파일 생성/수정

| 파일                   | 설명                                       |
| ---------------------- | ------------------------------------------ |
| `next.config.ts`       | Emotion 컴파일러, 이미지 도메인, 보안 헤더 |
| `tsconfig.json`        | 경로 별칭 (@/features/\*, @/lib/\* 등)     |
| `eslint.config.mjs`    | ESLint + Prettier + TypeScript 규칙        |
| `.prettierrc`          | 코드 포맷팅 규칙                           |
| `.prettierignore`      | Prettier 무시 파일                         |
| `.env.example`         | 환경변수 템플릿                            |
| `.env.local`           | 로컬 환경변수                              |
| `commitlint.config.js` | 커밋 메시지 규칙                           |
| `vitest.config.ts`     | Vitest 테스트 설정                         |

### 5단계: Git 설정

- **Husky 초기화**: `pnpm exec husky init`
- **pre-commit 훅**: `pnpm lint-staged` 실행
- **commit-msg 훅**: `pnpm commitlint` 실행
- **브랜치 이름**: `master` → `main` 변경

### 6단계: GitHub Actions 워크플로우

| 파일                                      | 설명                               |
| ----------------------------------------- | ---------------------------------- |
| `.github/workflows/ci.yml`                | Lint, Type Check, Test, Build 검증 |
| `.github/workflows/deploy-preview.yml`    | PR Preview 배포 (Vercel)           |
| `.github/workflows/deploy-production.yml` | Production 배포 (main 푸시)        |

### 7단계: GitHub 저장소 템플릿

| 파일                                        | 설명               |
| ------------------------------------------- | ------------------ |
| `.github/PULL_REQUEST_TEMPLATE.md`          | PR 템플릿          |
| `.github/ISSUE_TEMPLATE/bug_report.md`      | 버그 리포트 템플릿 |
| `.github/ISSUE_TEMPLATE/feature_request.md` | 기능 요청 템플릿   |
| `.github/CODEOWNERS`                        | 코드 소유자 설정   |

### 8단계: 핵심 Provider 및 라이브러리 파일 생성

**Providers:**

- `src/providers/QueryProvider.tsx` - TanStack Query 설정
- `src/providers/JotaiProvider.tsx` - Jotai 설정
- `src/providers/EmotionProvider.tsx` - Emotion SSR 지원
- `src/providers/index.tsx` - 통합 Providers

**GitHub API:**

- `src/lib/github/client.ts` - GraphQL 클라이언트
- `src/lib/github/queries.ts` - GraphQL 쿼리 (reviewThreads.isResolved)
- `src/lib/github/mutations.ts` - GraphQL 뮤테이션 (resolve/unresolve)
- `src/lib/github/types.ts` - 타입 정의

**Auth:**

- `src/lib/auth/config.ts` - NextAuth GitHub OAuth 설정
- `src/lib/auth/index.ts` - NextAuth 인스턴스 export

**기타:**

- `src/styles/theme/` - 색상, 타이포그래피, 스페이싱
- `src/constants/routes.ts` - 라우트 상수
- `src/constants/config.ts` - 앱 설정, 쿼리 키

---

## 생성된 커밋

```
f7605a2 chore(config): initial project setup with Next.js 15
8df774e feat(config): complete project structure setup
```

---

## 검증 결과

| 항목       | 결과                                 |
| ---------- | ------------------------------------ |
| Type Check | ✅ 통과                              |
| ESLint     | ✅ 통과                              |
| Build      | ✅ 성공                              |
| Dev Server | ✅ 정상 실행 (http://localhost:3000) |

---

## 다음 단계 (TODO)

### 필수 설정

1. **GitHub OAuth App 생성**
   - GitHub Settings > Developer Settings > OAuth Apps
   - Callback URL: `http://localhost:3000/api/auth/callback/github`
   - `.env.local`에 `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` 설정

2. **NEXTAUTH_SECRET 생성**
   ```bash
   openssl rand -base64 32
   ```

### 기능 개발

1. 로그인/로그아웃 UI 구현
2. 저장소 목록 페이지 (`/repos`)
3. PR 목록 페이지 (`/repos/[owner]/[repo]/pulls`)
4. PR 상세 - 미해결 conversation 목록
5. Resolve/Unresolve 기능

### 배포 설정

1. Vercel 프로젝트 연결
2. 환경 변수 설정 (GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, NEXTAUTH_SECRET)
3. GitHub Actions 시크릿 설정 (VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID)

---

## 참고 자료

- [Next.js App Router 문서](https://nextjs.org/docs/app)
- [NextAuth.js v5 문서](https://authjs.dev/)
- [TanStack Query 문서](https://tanstack.com/query/latest)
- [Jotai 문서](https://jotai.org/)
- [GitHub GraphQL API - Review Threads](https://docs.github.com/en/graphql/reference/objects#pullrequestreviewthread)
- [Emotion 문서](https://emotion.sh/docs/introduction)

---

## 파일 구조 (최종)

```
resolve/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy-preview.yml
│   │   └── deploy-production.yml
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── CODEOWNERS
├── .husky/
│   ├── pre-commit
│   └── commit-msg
├── .vscode/
│   ├── settings.json
│   └── extensions.json
├── src/
│   ├── app/
│   │   ├── (auth)/login/
│   │   ├── (auth)/callback/
│   │   ├── (dashboard)/repos/
│   │   ├── (dashboard)/settings/
│   │   ├── api/auth/[...nextauth]/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── features/
│   │   ├── auth/
│   │   ├── repositories/
│   │   ├── pull-requests/
│   │   └── conversations/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── feedback/
│   ├── lib/
│   │   ├── github/
│   │   └── auth/
│   ├── providers/
│   ├── stores/
│   ├── styles/theme/
│   ├── types/
│   └── constants/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── public/
├── .env.example
├── .env.local
├── .eslintrc.mjs
├── .gitignore
├── .prettierrc
├── .prettierignore
├── commitlint.config.js
├── next.config.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vitest.config.ts
├── HANDOFF.md
└── README.md
```

---

_문서 생성일: 2026-02-12_ _작성: Claude Opus 4.5_
