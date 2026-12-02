import type { Metadata } from "next"
import Link from "next/link"
import { course, phases } from "@/lib/study"
import { studies, teamProjects } from "@/lib/profile"
import { PageShell, SectionTitle } from "@/components/Section"
import { StudyAreaCards, phaseColors } from "@/components/StudyParts"
import { getStudyNotes, isAdmin } from "@/lib/study-notes"
import { categoryStyle } from "@/lib/study-categories"

export const metadata: Metadata = {
  title: "공부한 내용 | 유시우 포트폴리오",
}

export default async function StudyPage() {
  const weekCount = phases.reduce((n, p) => n + p.weeks.length, 0)
  const [notes, admin] = await Promise.all([getStudyNotes(), isAdmin()])

  return (
    <PageShell>
      {/* 수업 소개 */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-sage-100/70 blur-3xl" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">Study</p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-700 sm:text-4xl">한 학기 동안 공부한 내용</h1>
          <p className="mt-2 text-sm font-medium text-zinc-500">
            {course.term} · 「{course.name}」
          </p>
          <p className="mt-5 max-w-3xl leading-8 text-zinc-500">{course.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {course.stack.map((t) => (
              <span key={t} className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600">
                {t}
              </span>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat value={`${weekCount}주`} label="수업 기간" />
            <Stat value="11개" label="주차별 과제" />
            <Stat value={`${phases.length}단계`} label="학습 단계" />
            <Stat value={`${teamProjects.length}개`} label="팀 프로젝트" />
          </dl>
        </div>
      </section>

      {/* 학기 로드맵 */}
      <section className="mt-20">
        <SectionTitle eyebrow="Roadmap" title="주차별 학습 기록" description="하나의 프로젝트를 매주 조금씩 키워 가며 배웠습니다." />
        <nav className="mb-10 flex flex-wrap gap-2">
          {phases.map((p, i) => (
            <a
              key={p.range}
              href={`#phase-${i}`}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition hover:shadow-sm ${phaseColors[p.color].soft} ${phaseColors[p.color].text}`}
            >
              {p.range} · {p.title}
            </a>
          ))}
        </nav>

        <ol className="relative flex flex-col gap-14 border-l-2 border-zinc-200 pl-6 sm:pl-10">
          {phases.map((p, i) => {
            const c = phaseColors[p.color]
            return (
              <li key={p.range} id={`phase-${i}`} className="relative">
                <span
                  className={`absolute -left-[33px] top-1 size-4 rounded-full ring-4 ring-zinc-50 sm:-left-[49px] ${c.dot}`}
                />
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.badge}`}>{p.range}</span>
                  <h3 className="text-xl font-bold text-zinc-700">{p.title}</h3>
                </div>
                <p className="mt-2 text-zinc-500">{p.goal}</p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {p.weeks.map((w) => (
                    <article
                      key={w.week}
                      className={
                        w.exam
                          ? "rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-5"
                          : "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
                      }
                    >
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-sm font-bold ${c.text}`}>
                          W{String(w.week).padStart(2, "0")}
                        </span>
                        <h4 className="font-bold text-zinc-700">{w.title}</h4>
                      </div>
                      <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-6 text-zinc-500">
                        {w.points.map((pt) => (
                          <li key={pt} className="flex gap-2">
                            <span className={`mt-2 size-1.5 shrink-0 rounded-full ${c.dot}`} />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {/* 새로 공부한 내용 (사이트에서 직접 추가) */}
      <section id="notes" className="mt-24 scroll-mt-24">
        <SectionTitle
          eyebrow="Study Log"
          title="새로 공부한 내용"
          description="수업 이후에도 꾸준히 공부한 내용을 정리하고 있어요."
          action={
            admin && (
              <Link
                href="/study/notes/new"
                className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                + 공부 내용 추가
              </Link>
            )
          }
        />
        {notes.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-500">
            아직 추가한 공부 기록이 없어요.
          </p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {notes.map((n) => (
              <li key={n.id}>
                <Link
                  href={`/study/notes/${n.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${categoryStyle[n.category] ?? categoryStyle["기타"]}`}>
                      {n.category}
                    </span>
                    <span className="text-zinc-400">{n.studiedAt.replaceAll("-", ".")}</span>
                  </div>
                  <h3 className="mt-3 font-bold text-zinc-700 group-hover:text-gold-700">{n.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
                    {n.content.split("\n").map((l) => l.trim().replace(/^[-•*]\s*/, "")).filter(Boolean).join(" · ")}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 기술 스택 */}
      <section className="mt-24">
        <SectionTitle eyebrow="Skills" title="분야별로 정리한 기술" />
        <StudyAreaCards areas={studies} />
      </section>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-brand-50 px-6 py-5">
        <p className="text-zinc-600">배운 내용을 실제로 적용한 프로젝트도 확인해 보세요.</p>
        <div className="flex gap-4 text-sm font-semibold">
          <Link href="/projects#team" className="text-brand-600 hover:underline">
            팀 프로젝트 →
          </Link>
          <Link href="/projects" className="text-brand-600 hover:underline">
            개인 프로젝트 →
          </Link>
        </div>
      </div>
    </PageShell>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse rounded-2xl bg-zinc-50 px-4 py-4">
      <dt className="mt-0.5 text-sm text-zinc-500">{label}</dt>
      <dd className="text-2xl font-bold text-zinc-700">{value}</dd>
    </div>
  )
}
