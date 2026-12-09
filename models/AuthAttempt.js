import mongoose from "mongoose";

// Failed sign in and registration attempts, used for rate limiting across server instances.
// Each record expires automatically after the rate limit window.

export const ATTEMPT_WINDOW_SECONDS = 15 * 60;

const authAttemptSchema = new mongoose.Schema({
  key: { type: String, required: true, index: true }, // e.g. "login:email:<email>", "login:ip:<ip>"
  createdAt: { type: Date, default: Date.now },
});

authAttemptSchema.index({ createdAt: 1 }, { expireAfterSeconds: ATTEMPT_WINDOW_SECONDS });

export default mongoose.models.AuthAttempt ?? mongoose.model("AuthAttempt", authAttemptSchema);
