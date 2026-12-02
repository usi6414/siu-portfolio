// 홈페이지에 보이는 소개/공부/팀 프로젝트 내용을 이 파일 한 곳에서 관리합니다.
// 내용을 바꾸고 싶으면 아래 값만 수정하면 됩니다.

export const profile = {
  name: "유시우",
  role: "보안을 생각하며 웹을 만드는 개발자 지망생",
  school: "중부대학교 정보보호학과 2학년",
  university: "중부대학교",
  major: "정보보호학과",
  grade: "2학년",
  intro:
    "Next.js와 MongoDB로 웹 서비스를 직접 만들고 배포하면서, 같은 코드에 숨어 있는 보안 취약점을 찾고 고치는 법을 배우고 있습니다.",
  story: [
    "「웹서버보안프로그래밍」 수업에서 공지사항 게시판 하나로 시작해 로그인, 권한, 쇼핑몰 주문까지 한 프로젝트를 단계적으로 키워 봤습니다.",
    "학기 후반에는 OWASP Top 10을 바탕으로 XSS, NoSQL Injection, IDOR 같은 대표적인 취약점과 그 대응 방법을 실습하며, 기능이 잘 동작하는 것과 안전하게 동작하는 것은 다르다는 점을 배웠습니다.",
    "지금은 이 포트폴리오와 팀 프로젝트에 배운 보안 원칙을 하나씩 적용하고 있습니다.",
  ],
  // 프로필 이미지 (public 폴더 기준 경로)
  // tint: true  → 검은 배경 로고처럼 "밝은 부분만" 브랜드 색으로 칠해서 보여줌 (검정 없이 사이트 톤에 맞춤)
  // tint: false → 일반 사진 그대로 보여줌 (얼굴 사진으로 바꾸면 false로)
  avatar: { src: "/profile.jpg", tint: false },
  keywords: ["Next.js", "MongoDB", "Auth.js", "웹 보안", "OWASP"],
}

export const contacts = [
  { label: "GitHub", value: "github.com/usi6414", href: "https://github.com/usi6414" },
  { label: "블로그", value: "blog.naver.com/yhjk5620", href: "https://blog.naver.com/yhjk5620" },
]

export type StudyArea = {
  title: string
  summary: string
  color: "indigo" | "sky" | "emerald" | "amber"
  skills: string[]
  topics: string[]
}

// 분야별로 정리한 기술 (홈 · 소개 · 공부 페이지에서 사용)
export const studies: StudyArea[] = [
  {
    title: "프론트엔드",
    summary: "Next.js App Router로 화면과 페이지 구성",
    color: "indigo",
    skills: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    topics: [
      "File-based Routing과 [id] 동적 라우트",
      "Server Component와 Client Component 구분",
      "loading.tsx · error.tsx로 로딩/오류 화면 처리",
      "useFormStatus로 폼 제출 상태 표시",
    ],
  },
  {
    title: "백엔드 · 데이터베이스",
    summary: "서버에서 데이터를 저장하고 검증하는 흐름",
    color: "sky",
    skills: ["MongoDB Atlas", "Mongoose", "Server Actions", "Route Handler"],
    topics: [
      "Mongoose 스키마 설계와 CRUD",
      "Server Action으로 폼 데이터 저장",
      "$inc 원자적 연산으로 동시 주문 재고 처리",
      "주문 시점 가격 스냅샷 저장",
    ],
  },
  {
    title: "인증 · 웹 보안",
    summary: "로그인부터 OWASP 취약점 대응까지",
    color: "emerald",
    skills: ["Auth.js", "bcrypt", "RBAC", "OWASP Top 10"],
    topics: [
      "bcrypt 해시 저장과 JWT 세션 쿠키",
      "role + 소유권 기반 인가, 심층 방어",
      "XSS · NoSQL Injection · IDOR 재현과 수정",
      "Rate Limiting과 HTTP 보안 헤더",
    ],
  },
  {
    title: "배포 · 협업",
    summary: "만든 결과물을 공개하고 함께 관리하는 과정",
    color: "amber",
    skills: ["Git", "GitHub", "Vercel"],
    topics: [
      "GitHub push → Vercel 자동 배포",
      "시크릿은 .env.local · Vercel 환경변수로 분리",
      "feature 브랜치 → PR → main 협업 흐름",
    ],
  },
]

// 팀 역할 분담 카드 옆에 보여줄 아이콘 종류
export type RoleIcon = "chart" | "record" | "food" | "target"

export type TeamProject = {
  name: string
  period: string
  team: string
  summary: string
  myRole: string
  contributions: string[]
  roles?: { part: string; owner: string; me?: boolean; icon?: RoleIcon }[] // 팀 역할 분담
  tech: string[]
  link?: string
  demo?: string // Vercel 등 배포 주소
}

export const teamProjects: TeamProject[] = [
  {
    name: "탄단지 계산기",
    period: "2026.10 ~ 2026.11",
    team: "4명 (팀장 1 · 팀원 3)",
    summary:
      "신체 정보와 활동량으로 하루 칼로리·탄단지 목표를 계산하고, 식사를 기록해 통계와 코칭을 받는 식단 관리 웹 서비스입니다. 기능별로 담당을 나눠 자료조사부터 구현까지 각자 맡고, 팀장이 기능을 연결했습니다.",
    myRole: "팀원 · 부족 영양소 음식 추천",
    contributions: [
      "오늘 기록한 식사와 개인 목표량을 비교해 부족한 칼로리·탄수화물·단백질·지방을 계산하는 로직 구현",
      "부족분을 채울 수 있는 음식을 공공 음식 영양성분 데이터에서 찾아 추천하는 기능 담당",
      "추천 기능에 필요한 공공 데이터 API를 직접 조사 — API 데이터는 검색에만 쓰고, 사용자가 저장한 음식만 DB에 남도록 설계",
    ],
    roles: [
      { part: "식단 저장 · 통계", owner: "팀장 윤도현", icon: "chart" },
      { part: "탄단지 기록 · 잔여량", owner: "팀원 곽건우", icon: "record" },
      { part: "부족 영양소 음식 추천", owner: "팀원 유시우", me: true, icon: "food" },
      { part: "개인별 목표 · 권장량", owner: "팀원 홍영우", icon: "target" },
    ],
    tech: ["Next.js", "TypeScript", "Server Actions", "MongoDB", "공공데이터 API", "Three.js"],
    link: "https://github.com/hellovkd/JBU-Web-programing-team-project",
    demo: "https://team-project-eight-snowy.vercel.app",
  },
]
