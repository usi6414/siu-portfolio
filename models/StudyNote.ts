import { deleteModel, model, models, Schema } from "mongoose";

// 수업 이후에 새로 공부한 내용 기록. 관리자(사이트 주인)만 작성 · 수정 · 삭제할 수 있습니다.
const studyNoteSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    studiedAt: { type: Date, required: true }, // 공부한 날짜
    content: { type: String, required: true }, // 한 줄에 하나씩 정리한 내용
  },
  { timestamps: true },
);

// 개발 중 스키마를 고치면 바로 반영되도록 다시 등록
if (process.env.NODE_ENV !== "production" && models.StudyNote) deleteModel("StudyNote");

export const StudyNote = models.StudyNote || model("StudyNote", studyNoteSchema);
