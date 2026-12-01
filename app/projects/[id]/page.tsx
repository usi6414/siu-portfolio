import { notFound } from "next/navigation"
import { getProject } from "@/lib/projects"
import { PageShell } from "@/components/Section"
import Link from "next/link"

type Props = { params: Promise<{ id: string }> }

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params
  const project = await getProject(id)

  if (!project) {
    notFound()
  }

  const techs = project.tech
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t)

  return (
    <PageShell>
      <Link href="/projects" className="text-sm font-semibold text-zinc-500 hover:text-brand-600">
        ← 목록으로
      </Link>

      <section className="mt-6 rounded-3xl border border-brand-100 bg-linear-to-br from-brand-50 to-white p-8 sm:p-10">
        <p className="text-sm font-semibold text-gold-700">Project 0{project.id}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-700 sm:text-4xl">{project.name}</h1>
        <p className="mt-4 max-w-2xl leading-8 text-zinc-500">{project.detail}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {techs.map((t) => (
            <span key={t} className="rounded-full border border-brand-100 bg-white px-3 py-1 text-sm font-medium text-brand-700">
              {t}
            </span>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-700">배운 내용</h2>
          <ol className="mt-4 flex flex-col gap-3">
            {project.learned.map((item, i) => (
              <li key={item} className="flex gap-3 text-zinc-600">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-amber-100 bg-amber-50/70 p-7">
            <h2 className="text-lg font-bold text-zinc-700">느낀 점</h2>
            <p className="mt-3 leading-7 text-zinc-600">{project.review}</p>
          </section>

          <section className="flex flex-col gap-3">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand-600 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              GitHub에서 보기
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-brand-200 bg-white px-5 py-3 text-center text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
              >
                배포 사이트 바로가기
              </a>
            )}
          </section>
        </div>
      </div>
    </PageShell>
  )
}
