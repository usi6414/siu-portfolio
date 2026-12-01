import { auth } from "@/auth";
import { searchGuestbooks } from "@/lib/guestbook";
import { DeleteGuestbookButton } from "@/components/DeleteGuestbookButton";
import { PageShell, SectionTitle } from "@/components/Section";
import Link from "next/link";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function GuestbookPage({ searchParams }: Props) {
  const { q } = await searchParams
  const [guestbooks, session] = await Promise.all([searchGuestbooks(q), auth()])
  const userId = session?.user?.id

  return (
    <PageShell>
      <SectionTitle
        eyebrow="Guestbook"
        title="방명록"
        description="하고 싶은 말을 자유롭게 남겨주세요."
        action={
          // 로그인 전에는 로그인 페이지로 보내고, 로그인 후 글쓰기 화면으로 돌아옵니다.
          <Link
            href={userId ? "/guestbook/new" : "/login?callbackUrl=/guestbook/new"}
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {userId ? "+ 새 글 작성" : "로그인하고 글 남기기"}
          </Link>
        }
      />

      <form className="mb-8 flex flex-wrap items-center gap-2" action="/guestbook">
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="방명록 내용으로 검색"
          className="w-full max-w-sm rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-300 focus:ring-3 focus:ring-brand-100"
        />
        <button
          type="submit"
          className="rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-600 hover:border-brand-300 hover:text-brand-700"
        >
          검색
        </button>
        {q && (
          <Link href="/guestbook" className="px-2 text-sm text-zinc-500 underline underline-offset-4 hover:text-brand-600">
            초기화
          </Link>
        )}
      </form>

      {guestbooks.length === 0 && (
        <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-500">
          {q ? <>&ldquo;{q}&rdquo;에 대한 검색 결과가 없습니다.</> : "아직 방명록이 없어요."}
        </p>
      )}

      <ul className="grid gap-4 md:grid-cols-2">
        {guestbooks.map((g) => (
          <li key={g.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <p className="flex-1 whitespace-pre-wrap leading-7 text-zinc-600">{g.content}</p>
            <div className="mt-4 flex items-center justify-between text-sm text-zinc-400">
              <p>
                <span className="font-semibold text-zinc-500">{g.author}</span> · {g.createdAt}
              </p>
              {userId && g.userId === userId && <DeleteGuestbookButton id={g.id} />}
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
