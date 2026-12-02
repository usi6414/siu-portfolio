"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { isValidObjectId } from "mongoose"
import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import { STUDY_CATEGORIES } from "@/lib/study-categories"
import { StudyNote } from "@/models/StudyNote"

export type StudyFormState = { error?: string } | undefined

// 버튼을 숨기는 것만으로는 보안이 아니므로, 저장 · 삭제할 때마다 서버에서 관리자인지 다시 확인합니다.
async function requireAdmin() {
  const session = await auth()
  if (session?.user?.role !== "admin") throw new Error("관리자만 공부 기록을 관리할 수 있습니다.")
}

function readForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim()
  const category = String(formData.get("category") ?? "").trim()
  const content = String(formData.get("content") ?? "").trim()
  const date = String(formData.get("studiedAt") ?? "").trim()

  if (!title || title.length > 80) return { error: "제목은 1~80자로 입력해주세요." }
  if (!(STUDY_CATEGORIES as readonly string[]).includes(category)) return { error: "분류를 선택해주세요." }
  if (!content) return { error: "공부한 내용을 입력해주세요." }
  if (content.length > 5000) return { error: "내용은 5000자까지 입력할 수 있습니다." }
  const studiedAt = new Date(`${date}T00:00:00+09:00`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(studiedAt.getTime())) return { error: "날짜를 확인해주세요." }

  return { data: { title, category, content, studiedAt } }
}

export async function saveStudyNoteAction(_prev: StudyFormState, formData: FormData): Promise<StudyFormState> {
  await requireAdmin()
  const parsed = readForm(formData)
  if ("error" in parsed) return { error: parsed.error }

  await connectDB()
  const id = String(formData.get("id") ?? "")
  let savedId = id
  if (id) {
    if (!isValidObjectId(id)) return { error: "잘못된 요청입니다." }
    const updated = await StudyNote.findByIdAndUpdate(id, parsed.data)
    if (!updated) return { error: "이미 삭제된 기록입니다." }
  } else {
    const doc = await StudyNote.create(parsed.data)
    savedId = String(doc._id)
  }
  revalidatePath("/study")
  redirect(`/study/notes/${savedId}`)
}

export async function deleteStudyNoteAction(id: string) {
  await requireAdmin()
  if (!isValidObjectId(id)) throw new Error("잘못된 요청입니다.")
  await connectDB()
  await StudyNote.findByIdAndDelete(id)
  revalidatePath("/study")
  redirect("/study#notes")
}
