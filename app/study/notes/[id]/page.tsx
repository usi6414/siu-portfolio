import Link from "next/link"
import { notFound } from "next/navigation"
import { getStudyNote, isAdmin } from "@/lib/study-notes"
import { categoryStyle } from "@/lib/study-categories"
import { PageShell } from "@/components/Section"

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props) {
  const note = await getStudyNote((await params).id)
  return { title: note ? `${note.title} | 유시우 포트폴리오` : "공부 기록" }
}

export default async function StudyNotePage({ params }: Props) {
  const { id } = await params
  const [note, admin] = await Promise.all([getStudyNote(id), isAdmin()])
  if (!note) notFound()

  const lines = note.content.split("\n").map((l) => l.trim()).filter(Boolean)

  return (
    <PageShell>
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <Link href="/study#notes" className="text-sm font-semibold text-zinc-500 hover:text-brand-600">
            ← 공부한 내용으로
          </Link>
          {admin && (
            <Link
              href={`/study/notes/${note.id}/edit`}
              className="rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm font-semibold text-zinc-600 transition hover:border-gold-300 hover:text-gold-700"
            >
              수정
            </Link>
          )}
        </div>

        <article className="mt-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${categoryStyle[note.category] ?? categoryStyle["기타"]}`}>
              {note.category}
            </span>
            <span className="text-zinc-400">{note.studiedAt.replaceAll("-", ".")}</span>
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-700 sm:text-3xl">{note.title}</h1>
          {/* 한 줄씩 목록으로 보여줍니다. 내용은 글자로만 출력되므로 HTML이 실행되지 않아요(XSS 방지). */}
          <ul className="mt-6 flex flex-col gap-2.5 leading-7 text-zinc-600">
            {lines.map((line, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold-500" />
                <span className="whitespace-pre-wrap">{line.replace(/^[-•*]\s*/, "")}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </PageShell>
  )
}
