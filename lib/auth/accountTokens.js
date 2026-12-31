import "server-only";
import { createHash, randomBytes } from "node:crypto";
import AuthToken from "@/models/AuthToken";

// Expiring, single-use tokens for email verification and password reset (models/AuthToken.js).
// The raw token is returned only to the caller that emails it; it is never stored, logged or sent
// in an API response.

export const TOKEN_TTL_SECONDS = {
  "verify-email": 24 * 60 * 60,
  "reset-password": 30 * 60,
};

const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/; // 32 random bytes, base64url
const hashToken = (token) => createHash("sha256").update(token).digest("hex");
export const isTokenFormat = (token) => typeof token === "string" && TOKEN_FORMAT.test(token);

/** Creates a new token for the user, replacing any earlier unused token with the same purpose. */
export async function issueToken(userId, purpose) {
  const token = randomBytes(32).toString("base64url");
  await AuthToken.deleteMany({ user: userId, purpose });
  await AuthToken.create({
    tokenHash: hashToken(token),
    user: userId,
    purpose,
    expiresAt: new Date(Date.now() + TOKEN_TTL_SECONDS[purpose] * 1000),
  });
  return token;
}

/** Consumes a valid, unexpired token atomically. Returns the user id, or null. A token works once. */
export async function consumeToken(token, purpose) {
  if (!isTokenFormat(token)) return null;
  const record = await AuthToken.findOneAndDelete({ tokenHash: hashToken(token), purpose, expiresAt: { $gt: new Date() } }).lean();
  return record ? record.user : null;
}

/** Checks a token without using it up (lets the reset page say early that a link has expired). */
export async function peekToken(token, purpose) {
  if (!isTokenFormat(token)) return false;
  return !!(await AuthToken.exists({ tokenHash: hashToken(token), purpose, expiresAt: { $gt: new Date() } }));
}

export const deleteUserTokens = (userId, purpose) => AuthToken.deleteMany({ user: userId, ...(purpose ? { purpose } : {}) });

/**
 * The public site address used in emailed links. Never taken from the request's Host header in
 * production (a forged Host could otherwise send reset links to another site). APP_URL wins, then
 * SITE_URL, then the address set by the host (Vercel's production domain or RENDER_EXTERNAL_URL); in development the request origin is used.
 */
export function siteUrl(request) {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL; // no protocol, never taken from the request
  const configured = (process.env.APP_URL || process.env.SITE_URL || (vercel && `https://${vercel}`) || process.env.RENDER_EXTERNAL_URL || "").trim();
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "https:" || (url.protocol === "http:" && process.env.NODE_ENV !== "production")) return url.origin;
    } catch {}
  }
  if (process.env.NODE_ENV !== "production" && request) return new URL(request.url).origin;
  return null;
}
