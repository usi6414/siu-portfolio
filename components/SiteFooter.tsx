import { contacts, profile } from "@/lib/profile"

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-bold text-zinc-700">{profile.name}</p>
          <p className="text-sm text-zinc-500">개인 포트폴리오</p>
        </div>
        <ul className="flex flex-wrap gap-2 text-sm">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border border-zinc-200 px-3.5 py-1.5 text-zinc-500 transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                {c.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
