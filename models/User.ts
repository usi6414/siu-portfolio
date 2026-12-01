import { model, models, Schema } from "mongoose";

// 비밀번호는 평문이 아니라 bcrypt 해시(passwordHash)로만 저장합니다.
const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true },
);

export const User = models.User || model("User", userSchema);
