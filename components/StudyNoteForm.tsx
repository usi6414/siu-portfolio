"use client"

import { useActionState, useTransition } from "react"
import { deleteStudyNoteAction, saveStudyNoteAction } from "@/lib/study-actions"
import { STUDY_CATEGORIES } from "@/lib/study-categories"
import type { StudyNote } from "@/lib/study-notes"

const inputClass =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-600 outline-none transition placeholder:text-zinc-300 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100/70"

const labelClass = "text-sm font-semibold text-zinc-600"

// 공부 내용 추가 · 수정 폼 (note가 있으면 수정)
export function StudyNoteForm({ note, today }: { note?: StudyNote; today: string }) {
  const [state, action, pending] = useActionState(saveStudyNoteAction, undefined)
  const [deleting, startDelete] = useTransition()

  return (
    <form action={action} className="flex flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
      {note && <input type="hidden" name="id" value={note.id} />}
      {state?.error && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {state.error}
        </p>
      )}

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>제목</span>
        <input name="title" required maxLength={80} defaultValue={note?.title} placeholder="예: React Query로 서버 상태 관리하기" className={inputClass} />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>분류</span>
          <select name="category" required defaultValue={note?.category ?? STUDY_CATEGORIES[0]} className={inputClass}>
            {STUDY_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className={labelClass}>공부한 날짜</span>
          <input name="studiedAt" type="date" required defaultValue={note?.studiedAt ?? today} className={inputClass} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className={labelClass}>
          공부한 내용 <span className="font-normal text-zinc-400">(한 줄에 하나씩 정리하면 목록으로 보여요)</span>
        </span>
        <textarea
          name="content"
          required
          rows={12}
          maxLength={5000}
          defaultValue={note?.content}
          placeholder={"useQuery로 데이터를 불러오고 캐싱하는 방법\n서버 상태와 클라이언트 상태를 나누는 이유\n느낀 점: ..."}
          className={`resize-y leading-7 ${inputClass}`}
        />
      </label>

      <div className="flex items-center justify-between gap-3 pt-2">
        {note ? (
          <button
            type="button"
            disabled={pending || deleting}
            onClick={() => {
              if (confirm("이 공부 기록을 삭제할까요? 되돌릴 수 없어요.")) startDelete(() => deleteStudyNoteAction(note.id))
            }}
            className="rounded-full px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
          >
            {deleting ? "삭제 중..." : "삭제"}
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={pending || deleting}
          className="h-11 rounded-full bg-brand-600 px-6 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
        >
          {pending ? "저장 중..." : note ? "수정 완료" : "기록하기"}
        </button>
      </div>
    </form>
  )
}
