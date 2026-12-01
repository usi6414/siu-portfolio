import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { createGuestbookAction } from "@/lib/actions";
import { SubmitButton } from "@/components/SubmitButton";
import { PageShell, SectionTitle } from "@/components/Section";

const inputClass =
  "rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-600 outline-none transition placeholder:text-zinc-300 focus:border-brand-300 focus:bg-white focus:ring-4 focus:ring-brand-100/70";

export default async function NewGuestbookPage() {
  // 로그인한 회원만 글을 쓸 수 있어요. 로그인 후 이 페이지로 다시 돌아옵니다.
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/guestbook/new");

  return (
    <PageShell>
      <div className="mx-auto max-w-xl">
        <SectionTitle eyebrow="Guestbook" title="방명록 작성" description="응원, 피드백, 인사 모두 환영해요!" />
        <form
          action={createGuestbookAction}
          className="flex flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="author" className="text-sm font-semibold text-zinc-600">
              작성자 <span className="font-normal text-zinc-400">(닉네임으로 바꿔도 돼요 · 20자 이내)</span>
            </label>
            <input
              id="author"
              name="author"
              type="text"
              maxLength={20}
              required
              defaultValue={session.user.name ?? ""}
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="content" className="text-sm font-semibold text-zinc-600">
              내용 <span className="font-normal text-zinc-400">(300자 이내)</span>
            </label>
            <textarea
              id="content"
              name="content"
              rows={6}
              maxLength={300}
              required
              className={`resize-none ${inputClass}`}
            />
          </div>
          <SubmitButton label="등록하기" />
        </form>
      </div>
    </PageShell>
  );
}
