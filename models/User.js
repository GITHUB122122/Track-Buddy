import mongoose from "mongoose";

// Accounts for customers ("user") and administrators ("admin").
// Public registration ALWAYS creates role "user"; admins are created only with
// scripts/create-admin.mjs. The password hash is never selected unless explicitly requested.

export const ROLES = ["admin", "user"];
export const ACCOUNT_STATUSES = ["active", "disabled"];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: "user", required: true },
    status: { type: String, enum: ACCOUNT_STATUSES, default: "active", required: true },
    lastLoginAt: { type: Date },
    // Customer profile and account security.
    phone: { type: String, trim: true, maxlength: 20, default: "" },
    emailVerifiedAt: { type: Date, default: null },
    passwordChangedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export default mongoose.models.User ?? mongoose.model("User", userSchema);
