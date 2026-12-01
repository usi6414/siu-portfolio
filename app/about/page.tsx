import type { Metadata } from "next";
import { Avatar } from "@/components/Avatar";
import { ArrowUpRight, FolderGit2, NotebookPen, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { contacts, profile, studies, teamProjects } from "@/lib/profile";
import { course, phases } from "@/lib/study";
import { PageShell, SectionTitle } from "@/components/Section";

export const metadata: Metadata = {
  title: "소개 | 유시우 포트폴리오",
};

// 연락처 카드에 보여줄 아이콘과 짧은 설명 (주소 대신)
const contactMeta: Record<string, { icon: LucideIcon; desc: string }> = {
  GitHub: { icon: FolderGit2, desc: "코드와 프로젝트 저장소" },
  블로그: { icon: NotebookPen, desc: "공부하며 정리한 글" },
};

const areaDot: Record<string, string> = {
  indigo: "bg-brand-500",
  sky: "bg-sky-400",
  emerald: "bg-sage-500",
  amber: "bg-amber-400",
};

export default function AboutPage() {
  const info = [
    { label: "학교", value: profile.university },
    { label: "학과", value: profile.major },
    { label: "학년", value: profile.grade },
  ];

  return (
    <PageShell>
      {/* 프로필 */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand-100/80 blur-3xl" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
          <Avatar size={112} className="ring-8 ring-gold-100" />
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">About me</p>
            <h1 className="mt-2 text-3xl font-bold text-zinc-700 sm:text-4xl">{profile.name}</h1>
            <p className="mt-4 max-w-2xl leading-8 text-zinc-500">{profile.intro}</p>
          </div>
        </div>

        <dl className="relative mt-8 grid grid-cols-3 gap-3 border-t border-zinc-100 pt-8">
          {info.map((i) => (
            <div key={i.label} className="rounded-2xl bg-zinc-50 px-4 py-3">
              <dt className="text-xs font-semibold text-zinc-400">{i.label}</dt>
              <dd className="mt-1 font-bold text-zinc-700">{i.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* 이야기 */}
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-700">이렇게 공부해 왔어요</h2>
          <div className="mt-5 flex flex-col gap-4 leading-8 text-zinc-500">
            {profile.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link
            href="/study"
            className="mt-6 inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            주차별 공부 기록 보기 →
          </Link>
        </section>

        {/* 한 학기 요약 */}
        <section className="flex flex-col gap-4 rounded-3xl border border-brand-100 bg-linear-to-br from-brand-50 to-white p-8">
          <h2 className="text-lg font-bold text-zinc-700">「{course.name}」 한 학기</h2>
          <dl className="grid grid-cols-2 gap-3">
            <Summary value={`${phases.reduce((n, p) => n + p.weeks.length, 0)}주`} label="수업" />
            <Summary value="11개" label="주차별 과제" />
            <Summary value={`${phases.length}단계`} label="학습 단계" />
            <Summary value={`${teamProjects.length}개`} label="팀 프로젝트" />
          </dl>
          <ul className="mt-auto flex flex-col gap-2 text-sm text-zinc-500">
            {phases.slice(0, 4).map((p) => (
              <li key={p.range} className="flex gap-3">
                <span className="w-20 shrink-0 font-semibold text-brand-500">{p.range}</span>
                {p.title}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 기술 */}
      <section className="mt-20">
        <SectionTitle eyebrow="Skills" title="다뤄본 기술" />
        <div className="divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white shadow-sm">
          {studies.map((s) => (
            <div key={s.title} className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 sm:w-48 sm:shrink-0">
                <span className={`size-2.5 rounded-full ${areaDot[s.color]}`} />
                <span className="font-bold text-zinc-700">{s.title}</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {s.skills.map((sk) => (
                  <li key={sk} className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-600">
                    {sk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 연락처 */}
      <section className="mt-20">
        <SectionTitle eyebrow="Contact" title="연락처" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {contacts.map((c) => {
            const meta = contactMeta[c.label] ?? { icon: ArrowUpRight, desc: "바로가기" }
            const Icon = meta.icon
            return (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-200 hover:shadow-md"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-700 ring-1 ring-gold-100 transition group-hover:bg-gold-100">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-zinc-700">{c.label}</span>
                    <span className="block text-sm text-zinc-400">{meta.desc}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-zinc-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600" />
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </PageShell>
  );
}

function Summary({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse rounded-2xl border border-brand-100 bg-white px-4 py-3">
      <dt className="text-sm text-zinc-400">{label}</dt>
      <dd className="text-2xl font-bold text-brand-700">{value}</dd>
    </div>
  );
}
