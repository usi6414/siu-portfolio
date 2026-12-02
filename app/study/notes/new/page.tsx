import { redirect } from "next/navigation"
import { isAdmin } from "@/lib/study-notes"
import { StudyNoteForm } from "@/components/StudyNoteForm"
import { PageShell, SectionTitle } from "@/components/Section"

export default async function NewStudyNotePage() {
  // 관리자만 들어올 수 있어요 (저장할 때도 서버에서 다시 확인)
  if (!(await isAdmin())) redirect("/study")
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" })

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <SectionTitle eyebrow="Study" title="공부 내용 추가" description="새로 공부한 내용을 정리해 두세요." />
        <StudyNoteForm today={today} />
      </div>
    </PageShell>
  )
}
