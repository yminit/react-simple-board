# Simple Board

React + TypeScript 기반의 REST API 연동 게시판 프로젝트입니다.

기존에 개발한 **NestJS REST API(`nestjs-rest-api`)**를 활용하여 게시글 CRUD 기능을 구현하고, 프론트엔드와 백엔드 간 데이터 처리 과정을 학습하고 검증하는 것을 목표로 합니다.

## 1. 프로젝트 개요

| 항목                 | 내용                               |
| -------------------- | ---------------------------------- |
| 프로젝트명           | Simple Board                       |
| 개발 환경            | Vite                               |
| 프론트엔드           | React, TypeScript                  |
| 스타일링             | Tailwind CSS v4, Lucide React      |
| 라우팅               | React Router                       |
| 클라이언트 상태 관리 | Zustand                            |
| 서버 상태 관리       | TanStack Query                     |
| HTTP 통신            | Fetch API                          |
| 백엔드               | NestJS, Prisma                     |
| 데이터베이스         | Supabase PostgreSQL                |
| 테스트               | Vitest, React Testing Library, MSW |
| 배포                 | Vercel                             |

위 기술은 프로젝트에 적용할 계획이며, 실제 개발 과정에서 순차적으로 도입합니다.

## 2. 주요 기능

게시판에 다음 기능을 구현할 예정입니다.

| 기능             | 설명                            |
| ---------------- | ------------------------------- |
| 게시글 목록      | 게시글 조회 및 목록 표시        |
| 게시글 상세      | 게시글 제목, 내용, 작성일 확인  |
| 게시글 검색      | 제목을 기준으로 검색            |
| 게시글 등록      | 새 게시글 작성                  |
| 게시글 수정      | 기존 게시글 수정                |
| 게시글 삭제      | 삭제 확인 후 게시글 삭제        |
| 기본 게시글 보호 | `isSeed` 게시글 수정·삭제 제한  |
| 상태 관리        | Zustand 및 TanStack Query 활용  |
| 오류 처리        | 로딩, 오류, 빈 데이터 상태 처리 |

## 3. 프로젝트 구조

현재 Vite + React + TypeScript 기반으로 프로젝트를 생성하고 개발 환경을 구성하는 단계입니다.

```text
simple-board/
├── public/
├── src/
│   ├── api/           # REST API 요청
│   ├── components/    # 공통 컴포넌트
│   ├── hooks/         # Custom Hooks
│   ├── pages/         # 페이지 컴포넌트
│   ├── stores/        # Zustand 상태 관리
│   ├── types/         # TypeScript 타입
│   ├── lib/           # 공통 설정
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
└── vite.config.ts
```

기능 개발 과정에서 필요한 파일과 폴더를 추가합니다.

## 4. 실행 방법

### 4.1. 프로젝트 다운로드

```bash
git clone https://github.com/yminit/simple-board.git
cd simple-board
```

저장소가 생성되고 공개된 이후 사용할 수 있는 주소입니다.

### 4.2. 패키지 설치

```bash
npm install
```

### 4.3. 개발 서버 실행

```bash
npm run dev
```

기본적으로 `http://localhost:5173`에서 실행됩니다.

### 4.4. 프로덕션 빌드

```bash
npm run build
```

### 4.5. 코드 검사

```bash
npm run lint
```

## 5. 백엔드 API

이 프로젝트는 별도의 백엔드를 구현하지 않고 기존 NestJS REST API를 사용합니다.

**Backend Repository:** https://github.com/yminit/nestjs-rest-api

**API:** https://nestjs-rest-api-pi.vercel.app

| Method | Endpoint         | 설명             |
| ------ | ---------------- | ---------------- |
| GET    | `/api/posts`     | 게시글 목록 조회 |
| GET    | `/api/posts/:id` | 게시글 상세 조회 |
| POST   | `/api/posts`     | 게시글 등록      |
| PATCH  | `/api/posts/:id` | 게시글 수정      |
| DELETE | `/api/posts/:id` | 게시글 삭제      |

기본 게시글(`isSeed = true`)은 NestJS에서 수정 및 삭제를 제한합니다.

Supabase Cron을 이용하여 일반 게시글을 주기적으로 초기화하도록 구성했습니다.

## 6. 개발 계획

1. Vite + React + TypeScript 프로젝트 생성
2. 개발 환경 및 폴더 구조 정리
3. Tailwind CSS 설치 및 기본 스타일 구성
4. React Router 기반 페이지 구성
5. NestJS REST API 연결
6. TanStack Query 서버 상태 관리
7. Zustand 전역 UI 상태 관리
8. 게시글 목록 및 검색 구현
9. 게시글 상세 화면 구현
10. 게시글 등록 및 수정 구현
11. 게시글 삭제 구현
12. 테스트 및 코드 리팩터링
13. GitHub 문서화 및 Vercel 배포

## 7. 개발 목적

이 프로젝트를 통해 다음 역량을 보여주는 것을 목표로 합니다.

- React 컴포넌트 설계 및 재사용
- TypeScript 기반 타입 안정성
- Zustand를 이용한 클라이언트 상태 관리
- TanStack Query를 이용한 서버 데이터 관리
- Tailwind CSS 기반 반응형 UI
- REST API 연동 및 비동기 데이터 처리
- 오류 처리, 테스트 및 유지보수 가능한 코드 작성

실제 구현 과정에서 발생한 문제와 해결 과정은 개발 진행에 맞춰 문서화할 예정입니다.
