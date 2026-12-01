import Link from "next/link"
import { Avatar } from "@/components/Avatar"
import type { ReactNode } from "react"
import { LoginForm } from "@/components/AuthForms"

function CardFrame({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[2rem] border border-white/80 bg-white/80 p-7 shadow-[0_24px_60px_-28px_rgba(45,48,54,0.3)] ring-1 ring-brand-100/70 backdrop-blur-xl sm:p-9">
      {children}
    </div>
  )
}

function Monogram() {
  return (
    <Avatar size={64} className="mx-auto ring-6 ring-gold-100" />
  )
}

// 홈 첫 화면 카드: 로그인 전에는 진짜 로그인 폼, 로그인 후에는 환영 카드
export function HeroCard({ userName, ownerName }: { userName?: string | null; ownerName: string }) {
  if (userName) {
    return (
      <CardFrame>
        <div className="flex flex-col items-center text-center">
          <Monogram />
          <p className="mt-6 text-sm font-medium text-gold-700">Welcome</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-zinc-700">
            반가워요, <span className="text-brand-600">{userName}</span>님
          </p>
          <p className="mt-2 text-sm text-zinc-400">{ownerName}의 포트폴리오에 오신 걸 환영해요.</p>
          <div className="mt-7 flex w-full gap-2">
            <Link
              href="/about"
              className="flex-1 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              둘러보기
            </Link>
            <Link
              href="/projects"
              className="flex-1 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-600 transition hover:border-brand-300 hover:text-brand-700"
            >
              프로젝트
            </Link>
          </div>
        </div>
      </CardFrame>
    )
  }

  return (
    <CardFrame>
      <div className="mb-7 flex flex-col items-center text-center">
        <Monogram />
        <p className="mt-5 text-xl font-bold tracking-tight text-zinc-700">{ownerName}의 포트폴리오</p>
        <p className="mt-1 text-sm text-zinc-400">로그인하고 안으로 들어오세요</p>
      </div>
      <LoginForm callbackUrl="/" bare />
    </CardFrame>
  )
}
