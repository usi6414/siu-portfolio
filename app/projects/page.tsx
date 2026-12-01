import type { Metadata } from "next"
import { getProjects } from "@/lib/projects"
import { teamProjects } from "@/lib/profile"
import { LikeButton } from "@/components/LikeButton"
import { PageShell, SectionTitle, Tag } from "@/components/Section"
import { TeamProjectCard } from "@/components/TeamProjectCard"
import Link from "next/link"

export const metadata: Metadata = {
  title: "프로젝트 | 유시우 포트폴리오",
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <PageShell>
      <SectionTitle
        eyebrow="Projects"
        title="프로젝트"
        description="팀으로 함께 만든 프로젝트와 수업·개인 실습으로 만든 프로젝트입니다."
      />

      <nav className="mb-12 flex flex-wrap gap-2 text-sm font-medium">
        <a href="#team" className="rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-zinc-500 hover:border-brand-300 hover:text-brand-700">
          팀 프로젝트 <span className="text-zinc-400">{teamProjects.length}</span>
        </a>
        <a href="#personal" className="rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-zinc-500 hover:border-brand-300 hover:text-brand-700">
          개인 프로젝트 <span className="text-zinc-400">{projects.length}</span>
        </a>
      </nav>

      <section id="team">
        <h2 className="mb-5 text-xl font-bold text-zinc-700">팀 프로젝트</h2>
        <div className="flex flex-col gap-6">
          {teamProjects.map((p) => (
            <TeamProjectCard key={p.name} project={p} />
          ))}
        </div>
      </section>

      <section id="personal" className="mt-16">
        <h2 className="mb-5 text-xl font-bold text-zinc-700">개인 프로젝트</h2>
        <ul className="flex flex-col gap-4">
          {projects.map((p, i) => (
            <li
              key={p.id}
              className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-brand-200 hover:shadow-md sm:flex-row sm:items-center"
            >
              <span className="text-2xl font-bold text-brand-200">0{i + 1}</span>
              <Link href={`/projects/${p.id}`} className="group flex-1">
                <p className="text-lg font-bold text-zinc-700 group-hover:text-brand-700">{p.name}</p>
                <p className="mt-1 text-sm text-zinc-500">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                </div>
              </Link>
              <LikeButton id={p.id} initialLikes={p.likes} />
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
