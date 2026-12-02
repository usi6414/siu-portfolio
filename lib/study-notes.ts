import { isValidObjectId } from "mongoose"
import { auth } from "@/auth"
import { connectDB } from "@/lib/mongodb"
import { StudyNote as StudyNoteModel } from "@/models/StudyNote"

export type StudyNote = {
  id: string
  title: string
  category: string
  studiedAt: string // YYYY-MM-DD
  content: string
}

type Doc = { _id: unknown; title: string; category: string; studiedAt: Date; content: string }

function toNote(d: Doc): StudyNote {
  return {
    id: String(d._id),
    title: d.title,
    category: d.category,
    // 한국 시간 기준 날짜
    studiedAt: new Date(d.studiedAt).toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }),
    content: d.content,
  }
}

// 최근에 공부한 순서
export async function getStudyNotes(): Promise<StudyNote[]> {
  await connectDB()
  const docs = await StudyNoteModel.find().sort({ studiedAt: -1, createdAt: -1 }).lean()
  return docs.map((d) => toNote(d as unknown as Doc))
}

export async function getStudyNote(id: string): Promise<StudyNote | null> {
  // 잘못된 형식의 id로 DB 오류가 나지 않도록 먼저 검사
  if (!isValidObjectId(id)) return null
  await connectDB()
  const d = await StudyNoteModel.findById(id).lean()
  return d ? toNote(d as unknown as Doc) : null
}

// 화면에서 "추가 · 수정" 버튼을 보여줄지 정할 때 사용 (실제 권한 검사는 서버 액션에서 다시 함)
export async function isAdmin() {
  const session = await auth()
  return session?.user?.role === "admin"
}
