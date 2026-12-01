import type { ReactNode } from "react"

export function SectionTitle({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-700 sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-zinc-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500">
      {children}
    </span>
  )
}

export function PageShell({ children }: { children: ReactNode }) {
  return <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8">{children}</main>
}
