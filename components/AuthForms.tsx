"use client"

import Link from "next/link"
import { useActionState, type ReactNode } from "react"
import { loginAction, signupAction } from "@/lib/auth-actions"

const inputClass =
  "rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-600 outline-none transition placeholder:text-zinc-300 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100/70"

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-zinc-500">{label}</span>
      {children}
    </label>
  )
}

function ErrorBox({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
      {message}
    </p>
  )
}

function Submit({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-1 h-12 rounded-full bg-brand-600 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
    >
      {pending ? "처리 중..." : label}
    </button>
  )
}

const cardClass = "flex flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm"

export function LoginForm({ callbackUrl, bare = false }: { callbackUrl: string; bare?: boolean }) {
  const [state, action, pending] = useActionState(loginAction, undefined)

  return (
    <form action={action} className={bare ? "flex flex-col gap-4" : cardClass}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <ErrorBox message={state?.error} />
      <Field label="아이디">
        <input name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false} defaultValue={state?.username} className={inputClass} />
      </Field>
      <Field label="비밀번호">
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <Submit pending={pending} label="로그인" />
      <p className="text-center text-sm text-zinc-500">
        아직 계정이 없나요?{" "}
        <Link href={callbackUrl !== "/" ? `/signup?callbackUrl=${encodeURIComponent(callbackUrl)}` : "/signup"} className="font-semibold text-brand-600 hover:underline">
          회원가입
        </Link>
      </p>
    </form>
  )
}

export function SignupForm({ callbackUrl = "/" }: { callbackUrl?: string }) {
  const [state, action, pending] = useActionState(signupAction, undefined)

  return (
    <form action={action} className={cardClass}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <ErrorBox message={state?.error} />
      <Field label="이름">
        <input name="name" required maxLength={20} autoComplete="name" defaultValue={state?.name} className={inputClass} />
      </Field>
      <Field label="아이디 (영문 소문자 · 숫자 · _ 4~20자)">
        <input
          name="username"
          required
          minLength={4}
          maxLength={20}
          pattern="[a-zA-Z0-9_]{4,20}"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          defaultValue={state?.username}
          className={inputClass}
        />
      </Field>
      <Field label="비밀번호 (8자 이상)">
        <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className={inputClass} />
      </Field>
      <Field label="비밀번호 확인">
        <input name="confirm" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className={inputClass} />
      </Field>
      <Submit pending={pending} label="가입하기" />
      <p className="text-center text-sm text-zinc-500">
        이미 계정이 있나요?{" "}
        <Link href={callbackUrl !== "/" ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}` : "/login"} className="font-semibold text-brand-600 hover:underline">
          로그인
        </Link>
      </p>
    </form>
  )
}
