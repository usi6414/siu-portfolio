// 공부 기록 분류 (공부 페이지의 "분야별로 정리한 기술"과 같은 구분 + 기타)
// 화면(클라이언트)과 서버 양쪽에서 함께 쓰므로 DB 코드와 분리해 둡니다.
export const STUDY_CATEGORIES = ["프론트엔드", "백엔드 · 데이터베이스", "인증 · 웹 보안", "배포 · 협업", "기타"] as const

// 분류별 배지 색
export const categoryStyle: Record<string, string> = {
  "프론트엔드": "bg-brand-100 text-brand-700",
  "백엔드 · 데이터베이스": "bg-sky-100 text-sky-700",
  "인증 · 웹 보안": "bg-sage-100 text-sage-700",
  "배포 · 협업": "bg-amber-100 text-amber-700",
  "기타": "bg-zinc-100 text-zinc-600",
}
