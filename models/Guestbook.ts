import { deleteModel, model, models, Schema } from "mongoose";

const guestbookSchema = new Schema(
  {
    author: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    // 글을 쓴 회원의 id (본인 글만 삭제할 수 있도록 소유권 확인에 사용). 예전 글에는 없음.
    userId: { type: String, default: null, index: true },
  },
  {
    timestamps: true,
  },
);

// 개발 중에는 스키마를 고쳐도 서버가 예전 모델을 계속 쓰는 문제가 있어, 다시 등록합니다.
if (process.env.NODE_ENV !== "production" && models.Guestbook) deleteModel("Guestbook");

export const Guestbook = models.Guestbook || model("Guestbook", guestbookSchema);
