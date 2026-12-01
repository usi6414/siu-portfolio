import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { SignupForm } from "@/components/AuthForms"
import { PageShell, SectionTitle } from "@/components/Section"

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string | string[] }> }) {
  if (await auth()) redirect("/")
  const { callbackUrl } = await searchParams

  return (
    <PageShell>
      <div className="mx-auto max-w-md">
        <SectionTitle eyebrow="Sign up" title="회원가입" description="비밀번호는 bcrypt 해시로 안전하게 저장돼요." />
        <SignupForm callbackUrl={typeof callbackUrl === "string" ? callbackUrl : "/"} />
      </div>
    </PageShell>
  )
}
