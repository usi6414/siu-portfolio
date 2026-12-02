import { ChartColumn, ClipboardList, Salad, Target, UsersRound, type LucideIcon } from "lucide-react"
import type { RoleIcon, TeamProject } from "@/lib/profile"

// 역할별 아이콘: 통계 · 기록 · 음식 추천 · 목표
const roleIcons: Record<RoleIcon, LucideIcon> = {
  chart: ChartColumn,
  record: ClipboardList,
  food: Salad,
  target: Target,
}

export function TeamProjectCard({ project: p }: { project: TeamProject }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm md:grid-cols-[1fr_1.3fr]">
      <div className="flex flex-col gap-4 border-b border-brand-100 bg-linear-to-br from-brand-50 to-white p-7 md:border-r md:border-b-0">
        <p className="text-sm font-medium text-gold-700">{p.period}</p>
        <h3 className="text-2xl font-bold tracking-tight text-zinc-700">{p.name}</h3>
        <p className="leading-7 text-zinc-500">{p.summary}</p>
        <dl className="mt-auto grid gap-3 rounded-xl border border-brand-100 bg-white p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-400">팀 구성</dt>
            <dd className="font-semibold text-zinc-600">{p.team}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-zinc-400">나의 역할</dt>
            <dd className="font-semibold text-brand-700">{p.myRole}</dd>
          </div>
        </dl>
      </div>
      <div className="flex flex-col gap-5 p-7">
        <div>
          <h4 className="text-sm font-semibold text-zinc-400">내가 맡은 일</h4>
          <ol className="mt-3 flex flex-col gap-3">
            {p.contributions.map((c, i) => (
              <li key={c} className="flex gap-3 text-zinc-600">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {i + 1}
                </span>
                {c}
              </li>
            ))}
          </ol>
        </div>
        {p.roles && (
          <div>
            <h4 className="text-sm font-semibold text-zinc-400">팀 역할 분담</h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {p.roles.map((r) => {
                const Icon = r.icon ? roleIcons[r.icon] : UsersRound
                return (
                  <li
                    key={r.part}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                      r.me
                        ? "border-gold-200 bg-gold-50 text-gold-700"
                        : "border-zinc-200 text-zinc-500"
                    }`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                        r.me ? "bg-white text-gold-600 ring-1 ring-gold-200" : "bg-zinc-100 text-zinc-500"
                      }`}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{r.part}</span>
                      <span className="block text-xs opacity-80">
                        {r.owner}
                        {r.me && " (나)"}
                      </span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        <div className="mt-auto flex items-center justify-end">
          <div className="ml-auto flex gap-3">
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-zinc-500 hover:text-brand-600 hover:underline"
              >
                GitHub ↗
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-700"
              >
                배포 사이트 ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
