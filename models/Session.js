import mongoose from "mongoose";

// Server-side record of every issued token. A JWT is only accepted while its session exists, so
// deleting the session (logout, account disabled, "sign out everywhere") revokes the token at once.
// MongoDB removes expired sessions automatically through the TTL index on expiresAt.

const sessionSchema = new mongoose.Schema(
  {
    _id: { type: String }, // random session id, also the JWT "sid" claim
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    kind: { type: String, enum: ["admin", "customer"], required: true },
    expiresAt: { type: Date, required: true },
    userAgent: { type: String, maxlength: 300 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.Session ?? mongoose.model("Session", sessionSchema);
