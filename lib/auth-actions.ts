"use server"

import bcrypt from "bcryptjs"
import { AuthError } from "next-auth"
import { signIn, signOut } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import { User } from "@/models/User"

export type AuthFormState = { error?: string; email?: string; name?: string } | undefined

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// 로그인 시도 횟수 제한 (Rate Limiting): 같은 이메일로 5분 안에 5번 실패하면 잠시 막습니다.
// 서버 메모리에 저장하는 간단한 방식이라 서버가 재시작되면 초기화됩니다.
const MAX_ATTEMPTS = 5
const WINDOW_MS = 5 * 60 * 1000
const failures = new Map<string, { count: number; first: number }>()

function isLocked(email: string) {
  const f = failures.get(email)
  if (!f) return false
  if (Date.now() - f.first > WINDOW_MS) {
    failures.delete(email)
    return false
  }
  return f.count >= MAX_ATTEMPTS
}

function recordFailure(email: string) {
  const f = failures.get(email)
  if (!f || Date.now() - f.first > WINDOW_MS) failures.set(email, { count: 1, first: Date.now() })
  else f.count++
}

// 로그인 후 이동할 주소는 우리 사이트 안의 경로만 허용 (외부 사이트로 보내는 Open Redirect 방지)
function safeRedirect(value: FormDataEntryValue | null) {
  const path = String(value ?? "")
  return path.startsWith("/") && !path.startsWith("//") && !path.startsWith("/\\") ? path : "/"
}

export async function signupAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const confirm = String(formData.get("confirm") ?? "")
  const back = { name, email }

  // 화면의 required/maxLength는 우회할 수 있으므로 서버에서 다시 검사합니다.
  if (!name || name.length > 20) return { ...back, error: "이름은 1~20자로 입력해주세요." }
  if (!EMAIL_RE.test(email) || email.length > 100) return { ...back, error: "올바른 이메일을 입력해주세요." }
  if (password.length < 8 || password.length > 72) return { ...back, error: "비밀번호는 8~72자로 입력해주세요." }
  if (password !== confirm) return { ...back, error: "비밀번호 확인이 일치하지 않습니다." }

  await connectDB()
  if (await User.exists({ email })) return { ...back, error: "이미 가입된 이메일입니다." }

  const passwordHash = await bcrypt.hash(password, 10)
  await User.create({ name, email, passwordHash })

  // 가입이 끝나면 바로 로그인 상태로 만들어 홈으로 이동
  await signIn("credentials", { email, password, redirectTo: safeRedirect(formData.get("callbackUrl")) })
}

export async function loginAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const password = String(formData.get("password") ?? "")
  const redirectTo = safeRedirect(formData.get("callbackUrl"))

  if (!email || !password) return { email, error: "이메일과 비밀번호를 입력해주세요." }
  if (isLocked(email)) {
    return { email, error: "로그인 시도가 너무 많습니다. 5분 뒤에 다시 시도해주세요." }
  }

  try {
    await signIn("credentials", { email, password, redirectTo })
  } catch (error) {
    if (error instanceof AuthError) {
      recordFailure(email)
      return { email, error: "이메일 또는 비밀번호가 올바르지 않습니다." }
    }
    // 로그인에 성공하면 signIn이 redirect를 던집니다. 실패 기록을 지우고 그대로 던져야 이동합니다.
    failures.delete(email)
    throw error
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" })
}
