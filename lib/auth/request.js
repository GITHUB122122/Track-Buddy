import "server-only";
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import AuthAttempt from "@/models/AuthAttempt";

// Request helpers for auth Route Handlers: JSON responses, CSRF protection and rate limiting.

const NO_STORE = { "Cache-Control": "no-store" };

export const json = (data, status = 200, headers = {}) => NextResponse.json(data, { status, headers: { ...NO_STORE, ...headers } });
export const fail = (status, message, extra = {}) => json({ message, ...extra }, status, extra.headers);

/**
 * CSRF protection for state-changing requests: the browser's Origin (or Referer) must match this
 * site, and the body must be JSON (cross-site forms cannot send JSON without a CORS preflight,
 * which this API never approves). SameSite cookies add a second layer.
 */
export function checkSameOrigin(request) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const source = request.headers.get("origin") ?? request.headers.get("referer");
  let sourceHost = null;
  try {
    sourceHost = source ? new URL(source).host : null;
  } catch {}
  if (!host || !sourceHost || sourceHost !== host) return fail(403, "This request was blocked for security reasons. Please reload the page and try again.", { code: "csrf" });
  if (request.method !== "GET" && !(request.headers.get("content-type") ?? "").includes("application/json") && request.headers.get("content-length") !== "0") {
    return fail(415, "Unsupported request format.", { code: "content_type" });
  }
  return null;
}

/** Parses a small JSON body; returns null when it is missing, too large or invalid. */
export async function readJson(request, maxBytes = 10_000) {
  const text = await request.text();
  if (!text || text.length > maxBytes) return null;
  try {
    const data = JSON.parse(text);
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

export const clientIp = (request) => request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";

// Keys are hashed so emails and IP addresses are not stored in plain text.
const hashKey = (key) => createHash("sha256").update(key).digest("hex");

/**
 * Counts recent failed attempts. rules: [{ key, limit }]. Returns { limited, retryAfter }.
 * Attempts expire after the window (models/AuthAttempt.js).
 */
export async function checkRateLimit(rules) {
  for (const rule of rules) {
    const key = hashKey(rule.key);
    const count = await AuthAttempt.countDocuments({ key });
    if (count >= rule.limit) {
      const oldest = await AuthAttempt.findOne({ key }).sort({ createdAt: 1 }).lean();
      const retryAfter = oldest ? Math.max(60, Math.ceil((oldest.createdAt.getTime() + 15 * 60 * 1000 - Date.now()) / 1000)) : 900;
      return { limited: true, retryAfter };
    }
  }
  return { limited: false };
}

export const recordAttempt = (keys) => AuthAttempt.insertMany(keys.map((key) => ({ key: hashKey(key) })));
export const clearAttempts = (keys) => AuthAttempt.deleteMany({ key: { $in: keys.map(hashKey) } });

export const tooManyAttempts = (retryAfter) =>
  fail(429, `Too many attempts. Please wait ${Math.ceil(retryAfter / 60)} minutes and try again.`, { code: "rate_limited", headers: { "Retry-After": String(retryAfter) } });
