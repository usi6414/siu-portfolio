"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { CSSProperties } from "react"
import { profile } from "@/lib/profile"

const tabs = [
  { href: "/about", label: "소개" },
  { href: "/study", label: "공부" },
  { href: "/projects", label: "프로젝트" },
  { href: "/guestbook", label: "방명록" },
]

// 현재 보고 있는 페이지의 탭을 강조하고, 마우스를 올렸을 때만 글자 밑에 작은 박쥐 로고가 나타납니다.
export function NavTabs() {
  const pathname = usePathname()

  return (
    <nav aria-label="주요 메뉴" className="-mx-1 overflow-x-auto">
      <ul className="flex min-w-max items-center gap-1 rounded-full bg-zinc-100 p-1">
        {tabs.map((t) => {
          const active = pathname === t.href || pathname.startsWith(`${t.href}/`)
          return (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex items-center rounded-full px-4 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-white font-semibold text-zinc-700 shadow-sm"
                    : "font-medium text-zinc-500 hover:text-zinc-700"
                }`}
              >
                {t.label}
                <span
                  aria-hidden
                  className="nav-bat"
                  style={{ "--bat": `url(${profile.avatar.src})` } as CSSProperties}
                />
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
