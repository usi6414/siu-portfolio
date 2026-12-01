import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import { User } from "@/models/User"

// AUTH_SECRET이 없으면 세션 쿠키를 서명할 수 없으므로 바로 실패시킵니다 (fail fast).
if (!process.env.AUTH_SECRET) {
  throw new Error("AUTH_SECRET 환경변수가 없습니다.")
}

// localhost에서는 포트가 달라도 쿠키를 함께 쓰기 때문에, 다른 Auth.js 프로젝트(수업 실습·팀 프로젝트)의
// authjs.* 쿠키와 섞이지 않도록 이 포트폴리오만의 쿠키 이름을 씁니다.
// 배포(https)에서는 Auth.js 기본값과 똑같이 __Secure- / __Host- 접두사와 Secure 옵션을 붙입니다.
const secure = process.env.NODE_ENV === "production"
const cookieOptions = { httpOnly: true, sameSite: "lax" as const, path: "/", secure }

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" },
  cookies: {
    sessionToken: { name: `${secure ? "__Secure-" : ""}portfolio.session-token`, options: cookieOptions },
    callbackUrl: { name: `${secure ? "__Secure-" : ""}portfolio.callback-url`, options: cookieOptions },
    csrfToken: { name: `${secure ? "__Host-" : ""}portfolio.csrf-token`, options: cookieOptions },
  },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const email = String(credentials?.email ?? "").trim().toLowerCase()
        const password = String(credentials?.password ?? "")
        if (!email || !password) return null

        await connectDB()
        const user = await User.findOne({ email })
        // 이메일이 없을 때와 비밀번호가 틀릴 때를 구분하지 않고 똑같이 실패 처리
        if (!user) return null
        const ok = await bcrypt.compare(password, user.passwordHash)
        if (!ok) return null

        return { id: String(user._id), name: user.name, email: user.email, role: user.role }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as { role?: string }).role ?? "user"
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? "")
        ;(session.user as { role?: string }).role = String(token.role ?? "user")
      }
      return session
    },
  },
})
