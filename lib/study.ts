// 「웹서버보안프로그래밍」 한 학기(15주) 수업 내용을 정리한 데이터입니다.
// 출처: 강의 레포(websecprog)의 주차별 README

export const course = {
  name: "웹서버보안프로그래밍",
  term: "2026년 2학기",
  stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "MongoDB · Mongoose", "Auth.js v5", "Vercel"],
  summary:
    "Next.js로 풀스택 웹을 만들면서, 각 기능에 필요한 보안 원칙을 함께 배우는 수업입니다. 공지사항 게시판에서 시작해 인증·인가, 쇼핑몰, OWASP 보안 실습까지 한 프로젝트를 단계적으로 키워 나갔습니다.",
}

export type PhaseColor = "indigo" | "sky" | "violet" | "emerald" | "amber"

export type Week = {
  week: number
  title: string
  points: string[]
  exam?: boolean
}

export type Phase = {
  range: string
  title: string
  goal: string
  color: PhaseColor
  weeks: Week[]
}

export const phases: Phase[] = [
  {
    range: "1 ~ 4주차",
    title: "웹 기초와 Next.js",
    goal: "웹 개발의 큰 그림과 Next.js의 핵심 구조를 익혔습니다.",
    color: "indigo",
    weeks: [
      {
        week: 1,
        title: "강의 개요 & 풀스택 웹의 발전",
        points: [
          "정적 HTML → SPA → SSR/SSG → RSC로 이어지는 웹의 발전 흐름",
          "실제 보안사고 사례로 개발과 보안을 함께 배워야 하는 이유",
        ],
      },
      {
        week: 2,
        title: "테크스택 소개 & 개발환경 구축",
        points: [
          "Next.js · Tailwind · MongoDB · Auth.js · Vercel을 대안 기술과 비교",
          "Node.js 24, Git, VSCode, MongoDB Atlas 클러스터 준비",
        ],
      },
      {
        week: 3,
        title: "Next.js 프로젝트 설치와 구조",
        points: [
          "폴더가 곧 URL이 되는 File-based Routing",
          "Server Component 기본값과 \"use client\" 경계",
          "GitHub push → Vercel 자동 배포 한 사이클 완주",
        ],
      },
      {
        week: 4,
        title: "Next.js 핵심 기능 심화",
        points: [
          "[id] 동적 라우트와 loading.tsx 로딩 화면",
          "Server Action으로 서버 로직을 함수처럼 호출",
          "Route Handler로 JSON API 만들기, shadcn/ui 버튼 재사용",
        ],
      },
    ],
  },
  {
    range: "5 ~ 9주차",
    title: "게시판으로 배우는 DB · 인증 · 인가",
    goal: "공지사항 게시판을 메모리 저장 → MongoDB → 로그인 → 권한까지 단계적으로 발전시켰습니다.",
    color: "sky",
    weeks: [
      {
        week: 5,
        title: "첫 예제: 공지사항 게시판",
        points: [
          "<form action>으로 자바스크립트 없이 서버에 저장",
          "useFormStatus로 제출 중 상태 표시, 공통 헤더 컴포넌트",
          "팀 협업용 Git 브랜치 전략 (feature → PR → main)",
        ],
      },
      {
        week: 6,
        title: "MongoDB 연동 & CRUD",
        points: [
          "DB 주소는 코드가 아닌 .env.local 환경변수로 — 첫 시크릿 관리",
          "개발 중 DB 연결이 쌓이지 않게 하는 연결 캐싱",
          "error.tsx로 장애 시 내부 정보를 숨기고 안전하게 안내",
        ],
      },
      {
        week: 7,
        title: "인증 기초",
        points: [
          "인증(누구인가)과 인가(무엇을 할 수 있는가)의 구분",
          "bcrypt 해시로 비밀번호 저장, compare로 검증",
          "Auth.js Credentials 로그인과 서명된 JWT 세션 쿠키",
        ],
      },
      { week: 8, title: "중간고사", points: ["팀 프로젝트 기획서 발표"], exam: true },
      {
        week: 9,
        title: "인가 & 권한(RBAC)",
        points: [
          "proxy.ts 라우트 차단 + Server Action 재확인 = 심층 방어",
          "user/admin 역할과 \"내 글인가\" 소유권 검사",
          "버튼을 숨기는 것은 보안이 아니라는 것을 실습으로 확인",
        ],
      },
    ],
  },
  {
    range: "10 ~ 11주차",
    title: "쇼핑몰로 배우는 실전 설계",
    goal: "장바구니와 주문 기능을 만들며 클라이언트 값을 믿지 않는 설계를 연습했습니다.",
    color: "violet",
    weeks: [
      {
        week: 10,
        title: "쇼핑몰: 상품 & 장바구니",
        points: [
          "장바구니 저장 위치 비교 (쿠키 vs localStorage vs DB)",
          "가격은 쿠키에 두지 않고 항상 서버에서 다시 조회",
          "httpOnly 쿠키도 조작될 수 있으니 수량은 서버에서 재검증",
        ],
      },
      {
        week: 11,
        title: "쇼핑몰: 주문 완성",
        points: [
          "주문 시점의 이름·가격을 복사해 저장하는 가격 스냅샷",
          "$inc 원자적 연산으로 동시 주문에도 재고가 꼬이지 않게",
          "본인 주문만 조회, 남의 주문은 403이 아닌 404로 응답",
        ],
      },
    ],
  },
  {
    range: "12 ~ 14주차",
    title: "OWASP 웹 보안 실습",
    goal: "OWASP Top 10을 바탕으로 대표적인 웹 취약점의 원인과 소스코드 수준의 대응 방법을 실습했습니다.",
    color: "emerald",
    weeks: [
      {
        week: 12,
        title: "OWASP 웹보안 개론",
        points: [
          "OWASP Top 10 — \"내 코드에도 있을 수 있다\"는 감각",
          "저장형 XSS와 시크릿 노출을 우리 코드에서 직접 재현",
          "tsc · eslint 같은 정적 분석이 보안 취약점을 못 잡는 이유",
        ],
      },
      {
        week: 13,
        title: "소스코드 보안 실습 I",
        points: [
          "dangerouslySetInnerHTML 제거로 XSS 수정",
          "시크릿이 없으면 즉시 실패하는 fail fast 패턴",
          "정규식 이스케이프로 NoSQL Injection 방어, IDOR 재현",
        ],
      },
      {
        week: 14,
        title: "소스코드 보안 실습 II & 거버넌스",
        points: [
          "로그인 시도 횟수 제한(Rate Limiting)으로 무차별 대입 방어",
          "next.config.ts로 HTTP 보안 헤더 전역 적용",
          "보안 체크리스트 · 시크릿 스캐닝 · 코드 리뷰 같은 팀 단위 방어",
        ],
      },
    ],
  },
  {
    range: "15주차",
    title: "종합 & 최종 발표",
    goal: "배운 내용을 팀 프로젝트와 개인 포트폴리오로 종합했습니다.",
    color: "amber",
    weeks: [
      {
        week: 15,
        title: "최종 발표 & 총정리",
        points: ["팀 프로젝트 최종 발표, 보안 대책을 코드와 함께 설명"],
        exam: true,
      },
    ],
  },
]
