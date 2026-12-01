import { auth } from "@/auth";
import { profile } from "@/lib/profile";
import { HeroGate } from "@/components/HeroGate";
import { HeroCard } from "@/components/HeroCard";

// 홈은 포트폴리오의 "입구"입니다: 문이 열리고 로그인 박스(로그인 후에는 환영 카드)만 보여줍니다.
// 소개 · 공부 · 프로젝트 · 방명록은 상단 메뉴의 각 페이지에서 볼 수 있습니다.
export default async function Home() {
  const session = await auth();

  // 첫 화면을 브라우저 높이만큼 채워서, 하단(푸터)은 아래로 스크롤해야 보이게 합니다.
  return (
    <main className="relative flex min-h-[calc(100svh-4rem)] flex-1 items-center justify-center overflow-hidden bg-canvas px-5 py-20 sm:px-8">
      <div className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-gold-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 size-80 rounded-full bg-brand-100/80 blur-3xl" />
      <h1 className="sr-only">{profile.name}의 개인 포트폴리오</h1>
      <HeroGate>
        <HeroCard userName={session?.user?.name} ownerName={profile.name} />
      </HeroGate>
    </main>
  );
}
