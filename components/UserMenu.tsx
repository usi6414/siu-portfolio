import Link from "next/link"
import { auth } from "@/auth"
import { logoutAction } from "@/lib/auth-actions"

const pill =
  "rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:border-brand-300 hover:text-brand-700"

export async function UserMenu() {
  const session = await auth()

  if (!session?.user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login" className={pill}>
          로그인
        </Link>
        <Link
          href="/signup"
          className="rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          회원가입
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-zinc-500">
        <span className="font-semibold text-zinc-700">{session.user.name}</span>님
      </span>
      <form action={logoutAction}>
        <button type="submit" className={pill}>
          로그아웃
        </button>
      </form>
    </div>
  )
}
