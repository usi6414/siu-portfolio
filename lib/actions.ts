"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { createGuestbook, deleteOwnGuestbook } from "@/lib/guestbook"
import { likeProject } from "@/lib/projects"

export async function createGuestbookAction(formData: FormData) {
    // 화면에서 글쓰기 버튼을 막는 것과 별개로, 서버에서 로그인 여부를 다시 확인합니다 (심층 방어).
    const session = await auth()
    if (!session?.user?.id) {
        redirect("/login?callbackUrl=/guestbook/new")
    }

    // 작성자 이름은 닉네임으로 바꿀 수 있어요. 비워 두면 계정 이름을 씁니다.
    // (누가 썼는지는 이름이 아니라 userId로 구분하므로, 삭제 권한은 닉네임과 상관없이 본인에게만 있어요.)
    const author = String(formData.get("author") ?? "").trim() || String(session.user.name ?? "회원").trim()
    const content = String(formData.get("content") ?? "").trim()

    if (!content) {
        throw new Error("내용을 입력해주세요.")
    }

    // 화면의 maxLength는 우회할 수 있으므로 서버에서 다시 검사합니다.
    if (author.length > 20 || content.length > 300) {
        throw new Error("작성자는 20자, 내용은 300자까지 입력할 수 있습니다.")
    }

    await createGuestbook({ author, content, userId: session.user.id })
    revalidatePath("/guestbook")
        revalidatePath("/")
    redirect("/guestbook")
}

export async function deleteGuestbookAction(id: string) {
    const session = await auth()
    if (!session?.user?.id) {
        throw new Error("로그인이 필요합니다.")
    }
    // 삭제 버튼은 본인 글에만 보이지만, 서버에서도 본인 글인지 다시 확인합니다.
    const ok = await deleteOwnGuestbook(String(id), session.user.id)
    if (!ok) {
        throw new Error("본인이 작성한 글만 삭제할 수 있습니다.")
    }
    revalidatePath("/guestbook")
    revalidatePath("/")
}

export async function likeProjectAction(id: string) {
    return likeProject(id)
}
