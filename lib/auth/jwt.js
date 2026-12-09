import { SignJWT, jwtVerify } from "jose";
import { ISSUER, SESSION_KINDS } from "@/lib/auth/config";

// HS256 tokens signed with JWT_SECRET (server only). Used by Route Handlers, pages and proxy.js.

let secretKey;
function getSecret() {
  if (secretKey) return secretKey;
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
  secretKey = new TextEncoder().encode(secret);
  return secretKey;
}

/** Signs a session token. Payload: sub (user id), sid (session id), role. */
export async function signSessionToken({ userId, sessionId, role, kind, expiresAt }) {
  return new SignJWT({ sid: sessionId, role })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(String(userId))
    .setIssuer(ISSUER)
    .setAudience(SESSION_KINDS[kind].audience)
    .setIssuedAt()
    .setExpirationTime(Math.floor(expiresAt.getTime() / 1000))
    .sign(getSecret());
}

/** Verified claims for a token of the given kind, or null (bad signature, wrong audience, expired). */
export async function verifySessionToken(token, kind) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      issuer: ISSUER,
      audience: SESSION_KINDS[kind].audience,
      algorithms: ["HS256"],
    });
    if (payload.role !== SESSION_KINDS[kind].role || typeof payload.sid !== "string" || !payload.sub) return null;
    return payload;
  } catch {
    return null;
  }
}
