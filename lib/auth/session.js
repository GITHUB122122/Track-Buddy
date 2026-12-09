import "server-only";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import { SESSION_KINDS, cookieOptions } from "@/lib/auth/config";
import { signSessionToken, verifySessionToken } from "@/lib/auth/jwt";
import Session from "@/models/Session";
import User from "@/models/User";

// Server sessions. The JWT proves who issued the cookie; the Session document makes it revocable.
// A token is only accepted while its session exists, has not expired, and the user is still active
// with the role that session kind requires.

export const publicUser = (user) => ({ id: String(user._id), name: user.name, email: user.email, role: user.role });

/** Creates a session for the user and sets its HTTP-only cookie on the given response. */
export async function startSession(response, user, kind, request) {
  const config = SESSION_KINDS[kind];
  const sessionId = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + config.ttlSeconds * 1000);
  await Session.create({
    _id: sessionId,
    user: user._id,
    kind,
    expiresAt,
    userAgent: (request.headers.get("user-agent") ?? "").slice(0, 300),
  });
  const token = await signSessionToken({ userId: user._id, sessionId, role: user.role, kind, expiresAt });
  response.cookies.set(config.cookie, token, cookieOptions(kind, config.ttlSeconds));
  return response;
}

/** Resolves the signed in user for a session kind from the request cookies, or null. */
export async function getSessionUser(kind) {
  const config = SESSION_KINDS[kind];
  const store = await cookies();
  const claims = await verifySessionToken(store.get(config.cookie)?.value, kind);
  if (!claims) return null;

  await connectToDatabase();
  const session = await Session.findById(claims.sid).lean();
  if (!session || session.kind !== kind || String(session.user) !== claims.sub || session.expiresAt <= new Date()) return null;

  const user = await User.findById(claims.sub).lean();
  if (!user || user.status !== "active" || user.role !== config.role) return null;
  return { user: publicUser(user), sessionId: claims.sid, expiresAt: session.expiresAt };
}

/** Revokes the current session on the server and clears its cookie on the response. */
export async function endSession(response, kind) {
  const config = SESSION_KINDS[kind];
  const store = await cookies();
  const claims = await verifySessionToken(store.get(config.cookie)?.value, kind);
  if (claims) {
    await connectToDatabase();
    await Session.deleteOne({ _id: claims.sid, kind });
  }
  response.cookies.set(config.cookie, "", cookieOptions(kind, 0));
  return response;
}

/** Revokes every session a user has (for example after their account is disabled). */
export const revokeUserSessions = (userId) => Session.deleteMany({ user: userId });
