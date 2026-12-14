import mongoose from "mongoose";

// One-time tokens for email verification and password reset. Only a SHA-256 hash of the token is
// stored; the token itself exists only in the emailed link. A token is consumed by deleting it in a
// single atomic operation, so it can be used once. MongoDB removes expired tokens via the TTL index.

export const TOKEN_PURPOSES = ["verify-email", "reset-password"];

const authTokenSchema = new mongoose.Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    purpose: { type: String, enum: TOKEN_PURPOSES, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

authTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.AuthToken ?? mongoose.model("AuthToken", authTokenSchema);
