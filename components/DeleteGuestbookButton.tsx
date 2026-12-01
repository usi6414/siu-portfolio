"use client"

import { useTransition } from "react"
import { deleteGuestbookAction } from "@/lib/actions"

// 본인이 쓴 방명록 글에만 보이는 삭제 버튼 (서버에서도 본인 글인지 다시 확인함)
export function DeleteGuestbookButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition()

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!confirm("이 글을 삭제할까요? 되돌릴 수 없어요.")) return
        startTransition(async () => {
          try {
            await deleteGuestbookAction(id)
          } catch {
            alert("삭제하지 못했어요. 본인이 쓴 글인지 확인해주세요.")
          }
        })
      }}
      className="text-xs font-medium text-zinc-400 transition hover:text-rose-600 disabled:opacity-50"
    >
      {pending ? "삭제 중..." : "삭제"}
    </button>
  )
}
