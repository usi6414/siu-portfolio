import { deleteModel, model, models, Schema } from "mongoose";

// 비밀번호는 평문이 아니라 bcrypt 해시(passwordHash)로만 저장합니다.
// 새 가입은 아이디(username)를 쓰고, 예전에 이메일로 가입한 계정은 email로도 로그인할 수 있어요.
const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
    email: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true },
);

// 개발 중 스키마를 고치면 바로 반영되도록 다시 등록
if (process.env.NODE_ENV !== "production" && models.User) deleteModel("User");

export const User = models.User || model("User", userSchema);
