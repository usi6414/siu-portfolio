import Link from "next/link"
import { Avatar } from "@/components/Avatar"
import { Suspense } from "react"
import { NavTabs } from "@/components/NavTabs"
import { UserMenu } from "@/components/UserMenu"
import { contacts, profile } from "@/lib/profile"

export function SiteHeader() {
  const github = contacts.find((c) => c.label === "GitHub")

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Avatar size={36} className="ring-2 ring-brand-50" />
          <span className="leading-tight">
            <span className="block font-bold text-zinc-700">{profile.name}</span>
            <span className="block text-xs text-zinc-400">개인 포트폴리오</span>
          </span>
        </Link>

        <div className="order-2 flex items-center gap-2 md:order-3">
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm font-medium text-zinc-500 transition-colors hover:border-brand-300 hover:text-brand-700 sm:inline-block"
            >
              GitHub ↗
            </a>
          )}
          <Suspense fallback={<div className="h-8 w-32" />}>
            <UserMenu />
          </Suspense>
        </div>

        <div className="order-3 w-full md:order-2 md:w-auto">
          <NavTabs />
        </div>
      </div>
    </header>
  )
}
