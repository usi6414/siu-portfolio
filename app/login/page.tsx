import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { LoginForm } from "@/components/AuthForms"
import { PageShell, SectionTitle } from "@/components/Section"

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string | string[] }> }) {
  if (await auth()) redirect("/")
  const { callbackUrl } = await searchParams

  return (
    <PageShell>
      <div className="mx-auto max-w-md">
        <SectionTitle eyebrow="Login" title="로그인" description="가입한 아이디와 비밀번호로 로그인하세요." />
        <LoginForm callbackUrl={typeof callbackUrl === "string" ? callbackUrl : "/"} />
      </div>
    </PageShell>
  )
}
