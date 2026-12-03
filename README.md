# Simple Board

React와 TypeScript 기반의 REST API 연동 게시판 프로젝트입니다.

기존에 개발한 NestJS REST API를 활용하여 게시글 CRUD, 서버 사이드 검색 및 페이지네이션을 구현했습니다. 서버 상태와 클라이언트 상태를 분리하고, 재사용성과 유지보수성을 고려하여 구성했습니다.

- **Frontend:** https://github.com/yminit/react-simple-board
- **Backend:** https://github.com/yminit/nestjs-rest-api
- **Demo:** Vercel 배포 예정

## 1. 기술 스택

| 구분 | 기술 |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS v4, Radix UI |
| Routing | React Router |
| State Management | Zustand, TanStack Query |
| HTTP | Fetch API |
| Code Quality | ESLint, Prettier |
| Backend | NestJS, Prisma |
| Database | Supabase PostgreSQL |
| Deployment | Vercel |

## 2. 주요 기능

- 게시글 목록 및 상세 조회
- 게시글 등록, 수정, 삭제
- 제목 및 내용 검색
- 서버 사이드 페이지네이션
- 기본 게시글 수정 및 삭제 제한
- 로딩, 오류, 빈 데이터 상태 처리
- 반응형 UI

## 3. 주요 구현 방식

### 상태 관리

- **TanStack Query:** 서버 데이터 조회, 캐싱 및 Mutation 이후 데이터 동기화
- **Zustand:** 검색어 전역 상태 관리
- **React Router:** URL 기반 페이지 번호 관리
- **React State:** 입력값 및 다이얼로그 상태 관리

### 검색 및 페이지네이션

- 서버 사이드 검색 및 페이지네이션 구현
- 300ms Debounce를 적용하여 불필요한 API 요청 감소
- 검색 조건 및 페이지별 Query Key 관리
- 데이터 갱신 중 이전 목록 유지

### 코드 구조 및 재사용성

- API, 컴포넌트, Custom Hook, 상태 관리 및 타입 분리
- 공통 API 요청 함수 및 오류 처리
- 게시글 등록·수정 폼 재사용
- Radix UI 기반 수정 및 삭제 확인 다이얼로그

## 4. 프로젝트 구조

```text
src/
├── api/          # REST API
├── components/   # 공통 UI 컴포넌트
├── hooks/        # Query, Mutation 및 Custom Hooks
├── lib/          # 공통 함수 및 설정
├── pages/        # 페이지 컴포넌트
├── routes/       # 라우팅
├── store/        # Zustand 상태 관리
├── types/        # TypeScript 타입
├── App.tsx
├── main.tsx
└── index.css
```

## 5. 실행 방법

### 프로젝트 설치

```bash
git clone https://github.com/yminit/react-simple-board.git
cd react-simple-board
npm ci
```

### 환경변수 설정

프로젝트 루트에 `.env.local` 파일을 생성합니다.

```dotenv
VITE_API_BASE_URL=/api
API_PROXY_TARGET=https://nestjs-rest-api-pi.vercel.app
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드 및 코드 검사

```bash
npm run build
npm run lint
```

## 6. REST API

**Base URL:** https://nestjs-rest-api-pi.vercel.app/api

| Method | Endpoint | 설명 |
| --- | --- | --- |
| GET | `/posts` | 목록 조회 및 검색 |
| GET | `/posts/:id` | 상세 조회 |
| POST | `/posts` | 게시글 등록 |
| PATCH | `/posts/:id` | 게시글 수정 |
| DELETE | `/posts/:id` | 게시글 삭제 |

목록 조회는 `page`, `limit`, `search` 파라미터를 지원합니다.

기본 게시글(`isSeed`)은 수정 및 삭제가 제한되며, 일반 게시글은 백엔드에서 주기적으로 초기화하도록 구성되어 있습니다.