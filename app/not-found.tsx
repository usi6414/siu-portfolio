import Link from "next/link"
import { PageShell } from "@/components/Section"

// 없는 주소로 들어왔을 때 보여주는 페이지 (기본 검은 404 화면 대신 사이트 톤에 맞춤)
export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
        <p className="text-6xl font-bold tracking-tight text-gold-600">404</p>
        <h1 className="mt-4 text-2xl font-bold text-zinc-700">페이지를 찾을 수 없어요</h1>
        <p className="mt-3 leading-7 text-zinc-500">
          주소가 잘못되었거나, 페이지가 옮겨지거나 삭제되었을 수 있어요.
        </p>
        <div className="mt-8 flex gap-2">
          <Link
            href="/"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            홈으로
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-600 transition-colors hover:border-gold-300 hover:text-gold-700"
          >
            프로젝트 보기
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
