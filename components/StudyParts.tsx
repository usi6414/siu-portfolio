import type { PhaseColor } from "@/lib/study"
import type { StudyArea } from "@/lib/profile"

// 단계·분야 색상: 진한 배경 대신 옅은 배경 + 같은 계열의 글자색으로 부드럽게 구분합니다.
export const phaseColors: Record<PhaseColor, { badge: string; dot: string; soft: string; text: string }> = {
  indigo: { badge: "bg-brand-100 text-brand-700", dot: "bg-brand-500", soft: "bg-brand-50 border-brand-100", text: "text-brand-700" },
  sky: { badge: "bg-sky-100 text-sky-700", dot: "bg-sky-400", soft: "bg-sky-50 border-sky-100", text: "text-sky-700" },
  violet: { badge: "bg-mauve-100 text-mauve-700", dot: "bg-mauve-500", soft: "bg-mauve-50 border-mauve-100", text: "text-mauve-700" },
  emerald: { badge: "bg-sage-100 text-sage-700", dot: "bg-sage-500", soft: "bg-sage-50 border-sage-100", text: "text-sage-700" },
  amber: { badge: "bg-amber-100 text-amber-700", dot: "bg-amber-400", soft: "bg-amber-50 border-amber-100", text: "text-amber-700" },
}

const areaColors: Record<StudyArea["color"], { card: string; badge: string; dot: string }> = {
  indigo: { card: "bg-brand-50/70 border-brand-100", badge: "bg-white text-brand-700", dot: "bg-brand-500" },
  sky: { card: "bg-sky-50/70 border-sky-100", badge: "bg-white text-sky-700", dot: "bg-sky-400" },
  emerald: { card: "bg-sage-50/70 border-sage-100", badge: "bg-white text-sage-700", dot: "bg-sage-500" },
  amber: { card: "bg-amber-50/70 border-amber-100", badge: "bg-white text-amber-700", dot: "bg-amber-400" },
}

export function StudyAreaCards({ areas }: { areas: StudyArea[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {areas.map((s) => {
        const c = areaColors[s.color]
        return (
          <article key={s.title} className={`rounded-2xl border p-6 ${c.card}`}>
            <div className="flex items-center gap-2">
              <span className={`size-2.5 rounded-full ${c.dot}`} />
              <h3 className="text-lg font-bold text-zinc-700">{s.title}</h3>
            </div>
            <p className="mt-1 text-sm text-zinc-500">{s.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.skills.map((sk) => (
                <span key={sk} className={`rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${c.badge}`}>
                  {sk}
                </span>
              ))}
            </div>
            <ul className="mt-5 flex flex-col gap-2 text-sm text-zinc-600">
              {s.topics.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="text-zinc-400">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  )
}
