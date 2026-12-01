import { isValidObjectId } from "mongoose";
import { connectDB } from "./mongodb";
import { Guestbook as GuestbookModel } from "@/models/Guestbook";

export type Guestbook = {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  userId: string | null;
};

type GuestbookDocLike = {
  _id: unknown;
  author: string;
  content: string;
  createdAt?: Date;
  userId?: string | null;
};

function toGuestbook(doc: GuestbookDocLike): Guestbook {
  return {
    id: String(doc._id),
    author: doc.author,
    content: doc.content,
    createdAt: (doc.createdAt ?? new Date()).toISOString().slice(0, 10),
    userId: doc.userId ?? null,
  };
}

export async function getGuestbooks(): Promise<Guestbook[]> {
  await connectDB();
  const docs = await GuestbookModel.find().sort({ createdAt: -1 }).lean();
  return docs.map((doc) => toGuestbook(doc as GuestbookDocLike));
}

export async function createGuestbook(input: {
  author: string;
  content: string;
  userId: string;
}): Promise<Guestbook> {
  await connectDB();
  const doc = await GuestbookModel.create(input);
  return toGuestbook(doc);
}

// 본인 글만 삭제: _id와 userId가 둘 다 맞는 글만 지웁니다 (소유권 검사).
// 남의 글이거나 없는 글이면 false를 돌려줍니다.
export async function deleteOwnGuestbook(id: string, userId: string): Promise<boolean> {
  if (!isValidObjectId(id) || !userId) return false;
  await connectDB();
  const deleted = await GuestbookModel.findOneAndDelete({ _id: id, userId });
  return deleted !== null;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function searchGuestbooks(rawQuery: unknown): Promise<Guestbook[]> {
  
  if (typeof rawQuery !== "string" || rawQuery.trim() === "") {
    return getGuestbooks();
  }

  await connectDB();
  const safePattern = escapeRegExp(rawQuery.trim());
  const docs = await GuestbookModel.find({
    content: { $regex: safePattern, $options: "i" },
  })
    .sort({ createdAt: -1 })
    .lean();
  return docs.map((doc) => toGuestbook(doc as GuestbookDocLike));
}