import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse } from "next/server";
import AuthAttempt, { ATTEMPT_WINDOW_SECONDS } from "@/models/AuthAttempt";

// Request helpers for auth Route Handlers: JSON responses, CSRF protection and rate limiting.

const NO_STORE = { "Cache-Control": "no-store" };

export const json = (data, status = 200, headers = {}) => NextResponse.json(data, { status, headers: { ...NO_STORE, ...headers } });
export const fail = (status, message, extra = {}) => json({ message, ...extra }, status, extra.headers);

/**
 * CSRF protection for state-changing requests: the browser's Origin (or Referer) must match this
 * site, and the body must be JSON (cross-site forms cannot send JSON without a CORS preflight,
 * which this API never approves). SameSite cookies add a second layer.
 */
export function checkSameOrigin(request, { multipart = false } = {}) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const source = request.headers.get("origin") ?? request.headers.get("referer");
  let sourceHost = null;
  try {
    sourceHost = source ? new URL(source).host : null;
  } catch {}
  if (!host || !sourceHost || sourceHost !== host) return fail(403, "This request was blocked for security reasons. Please reload the page and try again.", { code: "csrf" });
  const type = request.headers.get("content-type") ?? "";
  const allowed = type.includes("application/json") || (multipart && type.includes("multipart/form-data"));
  const hasBody = Number(request.headers.get("content-length") ?? 0) > 0 || request.headers.has("transfer-encoding");
  if (request.method !== "GET" && hasBody && !allowed) {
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

/**
 * Client IP for rate limiting. Next.js only fills X-Forwarded-For from the socket when the header is
 * missing. Vercel overwrites the header with the visitor's address (one entry, not spoofable). On Render
 * it arrives as Render's proxy sends it: whatever the visitor supplied,
 * followed by the addresses each trusted proxy appended. Entries on the left are visitor-controlled
 * and are never used. TRUSTED_PROXY_HOPS is the number of trusted proxies that append (default 1, the
 * rightmost entry); confirm it after deploying with TRUSTED_PROXY_DEBUG. X-Real-IP is ignored (spoofable).
 * When the address cannot be determined, every such request shares one "unknown" bucket, so a
 * malformed or missing header can never create fresh limits.
 */
const MAX_PROXY_HOPS = 5;
function trustedHops() {
  const n = Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? "", 10);
  return Number.isInteger(n) && n >= 1 && n <= MAX_PROXY_HOPS ? n : 1;
}
const normaliseIp = (value) => {
  const ip = value.replace(/^::ffff:(?=\d+\.\d+\.\d+\.\d+$)/i, "").toLowerCase();
  return isIP(ip) ? ip : null;
};
const maskIp = (value) => (isIP(value) === 4 ? value.split(".").slice(0, 2).join(".") + ".x.x" : isIP(value) === 6 ? value.split(":").slice(0, 2).join(":") + ":…" : "invalid");

export function clientIp(request) {
  const chain = (request.headers.get("x-forwarded-for") ?? "").split(",").map((part) => part.trim()).filter(Boolean);
  const hops = trustedHops();
  const index = chain.length - hops;
  const ip = index >= 0 && chain.length <= 20 ? normaliseIp(chain[index]) : null;
  if (process.env.TRUSTED_PROXY_DEBUG === "true") {
    // Masked, opt-in diagnostics for confirming TRUSTED_PROXY_HOPS after deployment.
    console.info(`[client-ip] x-forwarded-for entries: ${chain.length} [${chain.map(maskIp).join(", ")}] | trusted hops: ${hops} | using: ${ip ? maskIp(ip) : "unknown"}`);
  }
  return ip ?? "unknown";
}

// Keys are hashed so emails and IP addresses are not stored in plain text.
const hashKey = (key) => createHash("sha256").update(key).digest("hex");

/**
 * Counts recent failed attempts. rules: [{ key, limit }]. Returns { limited, retryAfter }.
 * Attempts expire after the window (models/AuthAttempt.js).
 */
export async function checkRateLimit(rules) {
  for (const rule of rules) {
    const key = hashKey(rule.key);
    // Only attempts inside the window count. MongoDB removes expired records about once a minute,
    // so without this filter the limit could last up to a minute longer than the window.
    const recent = { key, createdAt: { $gt: new Date(Date.now() - ATTEMPT_WINDOW_SECONDS * 1000) } };
    const count = await AuthAttempt.countDocuments(recent);
    if (count >= rule.limit) {
      const oldest = await AuthAttempt.findOne(recent).sort({ createdAt: 1 }).lean();
      const retryAfter = oldest ? Math.max(60, Math.ceil((oldest.createdAt.getTime() + ATTEMPT_WINDOW_SECONDS * 1000 - Date.now()) / 1000)) : ATTEMPT_WINDOW_SECONDS;
      return { limited: true, retryAfter };
    }
  }
  return { limited: false };
}

export const recordAttempt = (keys) => AuthAttempt.insertMany(keys.map((key) => ({ key: hashKey(key) })));

/**
 * Records this attempt first, then checks the limits with it included, so parallel requests cannot all
 * pass the check before any of them is counted. A refused attempt is not kept (it does not extend the
 * wait). release() removes this attempt again, e.g. after a successful sign in.
 */
export async function reserveAttempt(rules) {
  const records = await recordAttempt(rules.map((rule) => rule.key));
  const release = () => AuthAttempt.deleteMany({ _id: { $in: records.map((r) => r._id) } });
  const result = await checkRateLimit(rules.map((rule) => ({ ...rule, limit: rule.limit + 1 })));
  if (result.limited) await release();
  return { ...result, release };
}

export const clearAttempts = (keys) => AuthAttempt.deleteMany({ key: { $in: keys.map(hashKey) } });

export const tooManyAttempts = (retryAfter) =>
  fail(429, `Too many attempts. Please wait ${Math.ceil(retryAfter / 60)} minutes and try again.`, { code: "rate_limited", headers: { "Retry-After": String(retryAfter) } });

/** Generic 500 response. Logs the error type only; never connection strings, tokens or request bodies. */
export function serverError(error, scope = "api") {
  const known = /^(Could not connect to MongoDB|MONGODB_URI is not set|JWT_SECRET must be set)/.test(error?.message ?? "");
  console.error(`[${scope}] ${error?.name ?? "Error"}: ${known ? error.message : "request failed"}`);
  return fail(500, "Something went wrong on our side. Please try again shortly.", { code: "server_error" });
}
