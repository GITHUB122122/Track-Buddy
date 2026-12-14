import "server-only";
import { after } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { SESSION_KINDS } from "@/lib/auth/config";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { validateLogin, validateRegistration } from "@/lib/auth/validation";
import { checkRateLimit, checkSameOrigin, clearAttempts, clientIp, fail, json, readJson, recordAttempt, serverError as baseServerError, tooManyAttempts } from "@/lib/auth/request";

const serverError = (error) => baseServerError(error, "auth");
import { endSession, getSessionUser, publicUser, startSession } from "@/lib/auth/session";
import User from "@/models/User";
import { siteUrl } from "@/lib/auth/accountTokens";
import { sendVerificationEmail } from "@/lib/email/accountEmails";

// Shared Route Handler logic for the customer and admin auth endpoints (app/api/auth/*).

const LIMITS = { email: 5, ip: 20, register: 10 };
const INVALID = "Invalid email or password.";


export function loginHandler(kind) {
  return async function POST(request) {
    const blocked = checkSameOrigin(request);
    if (blocked) return blocked;
    const body = await readJson(request);
    if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
    const { values, fieldErrors } = validateLogin(body);
    if (Object.keys(fieldErrors).length) return fail(400, "Please check the highlighted fields.", { code: "validation", fieldErrors });

    try {
      await connectToDatabase();
      const keys = [`login:${kind}:email:${values.email}`, `login:${kind}:ip:${clientIp(request)}`];
      const limit = await checkRateLimit([
        { key: keys[0], limit: LIMITS.email },
        { key: keys[1], limit: LIMITS.ip },
      ]);
      if (limit.limited) return tooManyAttempts(limit.retryAfter);

      const user = await User.findOne({ email: values.email }).select("+passwordHash");
      const matches = await verifyPassword(values.password, user?.passwordHash);
      // Same generic answer for unknown emails, wrong passwords, disabled accounts and wrong roles.
      if (!user || !matches || user.status !== "active" || user.role !== SESSION_KINDS[kind].role) {
        await recordAttempt(keys);
        return fail(401, INVALID, { code: "invalid_credentials" });
      }

      await clearAttempts([keys[0]]);
      user.lastLoginAt = new Date();
      await user.save();
      return startSession(json({ user: publicUser(user) }), user, kind, request);
    } catch (error) {
      return serverError(error);
    }
  };
}

export async function registerCustomer(request) {
  const blocked = checkSameOrigin(request);
  if (blocked) return blocked;
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const { values, fieldErrors } = validateRegistration(body);
  if (Object.keys(fieldErrors).length) return fail(400, "Please check the highlighted fields.", { code: "validation", fieldErrors });

  try {
    await connectToDatabase();
    const key = `register:ip:${clientIp(request)}`;
    const limit = await checkRateLimit([{ key, limit: LIMITS.register }]);
    if (limit.limited) return tooManyAttempts(limit.retryAfter);
    await recordAttempt([key]);

    const duplicate = { code: "email_taken", fieldErrors: { email: "An account with this email already exists. Try signing in." } };
    if (await User.exists({ email: values.email })) return fail(409, "An account with this email already exists.", duplicate);

    let user;
    try {
      // The role is always set here on the server; anything the browser sends is ignored.
      user = await User.create({ name: values.name, email: values.email, passwordHash: await hashPassword(values.password), role: "user", lastLoginAt: new Date() });
    } catch (error) {
      if (error?.code === 11000) return fail(409, "An account with this email already exists.", duplicate);
      throw error;
    }
    // The confirmation email is sent after the response, so a blocked SMTP port never delays sign up.
    const baseUrl = siteUrl(request);
    after(() => sendVerificationEmail(user, baseUrl));
    return startSession(json({ user: publicUser(user) }, 201), user, "customer", request);
  } catch (error) {
    return serverError(error);
  }
}

export function logoutHandler(kind) {
  return async function POST(request) {
    const blocked = checkSameOrigin(request);
    if (blocked) return blocked;
    try {
      return await endSession(json({ ok: true }), kind);
    } catch (error) {
      return serverError(error);
    }
  };
}

export function sessionHandler(kind) {
  return async function GET() {
    try {
      const session = await getSessionUser(kind);
      return json(session ? { user: session.user, expiresAt: session.expiresAt.toISOString() } : { user: null });
    } catch (error) {
      return serverError(error);
    }
  };
}
