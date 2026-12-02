import { notFound, redirect } from "next/navigation"
import { getStudyNote, isAdmin } from "@/lib/study-notes"
import { StudyNoteForm } from "@/components/StudyNoteForm"
import { PageShell, SectionTitle } from "@/components/Section"

export default async function EditStudyNotePage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/study")
  const { id } = await params
  const note = await getStudyNote(id)
  if (!note) notFound()

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <SectionTitle eyebrow="Study" title="공부 기록 수정" />
        <StudyNoteForm note={note} today={note.studiedAt} />
      </div>
    </PageShell>
  )
}
