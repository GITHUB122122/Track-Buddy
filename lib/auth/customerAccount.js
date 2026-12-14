import "server-only";
import { after } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { consumeToken, deleteUserTokens, isTokenFormat, peekToken, siteUrl } from "@/lib/auth/accountTokens";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { checkRateLimit, checkSameOrigin, clearAttempts, clientIp, fail, json, readJson, recordAttempt, serverError, tooManyAttempts } from "@/lib/auth/request";
import { getSessionUser, revokeUserSessions } from "@/lib/auth/session";
import { normalizeEmail, validateEmail, validateName, validateNewPassword, validatePhone } from "@/lib/auth/validation";
import { isEmailConfigured } from "@/lib/email/mailer";
import { sendPasswordChangedEmail, sendPasswordResetEmail, sendVerificationEmail } from "@/lib/email/accountEmails";
import Enquiry from "@/models/Enquiry";
import Review from "@/models/Review";
import Session from "@/models/Session";
import User from "@/models/User";

// Customer account Route Handlers: password reset, email verification, profile, password change,
// enquiry history and review submission. Customer sessions only ("user" role, customer cookie and
// audience), so an admin token is never accepted here and a customer can only reach their own data.

const RESET_SENT = "If an account exists for this email, a reset link is on its way. It expires in 30 minutes.";
const BAD_RESET_LINK = "This reset link is invalid or has expired. Please request a new one.";
const BAD_VERIFY_LINK = "This confirmation link is invalid or has expired. Sign in and request a new one from your account.";
const validation = (fieldErrors) => fail(400, "Please check the highlighted fields.", { code: "validation", fieldErrors });

/** Wraps a customer Route Handler: same-origin check for changes and a live customer session. */
export function customerRoute(handler) {
  return async function route(request, context) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      const blocked = checkSameOrigin(request);
      if (blocked) return blocked;
    }
    try {
      const session = await getSessionUser("customer");
      if (!session) return fail(401, "Please sign in to continue.", { code: "unauthorized" });
      await connectToDatabase();
      return await handler(request, { params: await context?.params, session });
    } catch (error) {
      return serverError(error, "account");
    }
  };
}

/** Public handler: same-origin check and a parsed JSON body. */
function publicRoute(handler) {
  return async function route(request) {
    const blocked = checkSameOrigin(request);
    if (blocked) return blocked;
    const body = await readJson(request);
    if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
    try {
      await connectToDatabase();
      return await handler(request, body);
    } catch (error) {
      return serverError(error, "account");
    }
  };
}

/* Forgot password: always the same answer, so it never reveals whether an email is registered. */
export const forgotPassword = publicRoute(async (request, body) => {
  const email = normalizeEmail(body.email);
  const emailError = validateEmail(email);
  if (emailError) return validation({ email: emailError });

  const keys = [`reset:email:${email}`, `reset:ip:${clientIp(request)}`];
  const limit = await checkRateLimit([
    { key: keys[0], limit: 3 },
    { key: keys[1], limit: 10 },
  ]);
  if (limit.limited) return tooManyAttempts(limit.retryAfter);
  await recordAttempt(keys);

  // The lookup and the email run after the response, so timing does not reveal registered emails.
  const baseUrl = siteUrl(request);
  after(async () => {
    try {
      const user = await User.findOne({ email, role: "user", status: "active" }).lean();
      if (user) await sendPasswordResetEmail(user, baseUrl);
    } catch (error) {
      console.error(`[account] reset request error: ${error?.name ?? "unknown"}`);
    }
  });
  return json({ ok: true, message: RESET_SENT });
});

// Failed token attempts are limited per IP (tokens are 256 bit random, so this only stops floods).
const tokenLimitKey = (request) => `token:ip:${clientIp(request)}`;
async function tokenLimited(request) {
  const limit = await checkRateLimit([{ key: tokenLimitKey(request), limit: 20 }]);
  return limit.limited ? tooManyAttempts(limit.retryAfter) : null;
}

/* Lets the reset page tell the customer early that a link has expired. Does not use the token up. */
export const checkResetToken = publicRoute(async (request, body) => {
  const limited = await tokenLimited(request);
  if (limited) return limited;
  const valid = await peekToken(body.token, "reset-password");
  if (!valid) await recordAttempt([tokenLimitKey(request)]);
  return json({ valid });
});

/* Sets a new password with a single-use reset token and signs the account out everywhere. */
export const resetPassword = publicRoute(async (request, body) => {
  const password = typeof body.password === "string" ? body.password : "";
  const passwordError = validateNewPassword(password);
  if (passwordError) return validation({ password: passwordError });
  if (!isTokenFormat(body.token)) return fail(400, BAD_RESET_LINK, { code: "invalid_token" });

  const limited = await tokenLimited(request);
  if (limited) return limited;
  const userId = await consumeToken(body.token, "reset-password");
  const user = userId && (await User.findOne({ _id: userId, role: "user" }));
  if (!user || user.status !== "active") {
    await recordAttempt([tokenLimitKey(request)]);
    return fail(400, BAD_RESET_LINK, { code: "invalid_token" });
  }

  user.passwordHash = await hashPassword(password);
  user.passwordChangedAt = new Date();
  user.emailVerifiedAt ??= new Date(); // opening the emailed link proves the address
  await user.save();
  await Promise.all([revokeUserSessions(user._id), deleteUserTokens(user._id, "reset-password"), clearAttempts([`login:customer:email:${user.email}`])]);
  const recipient = { name: user.name, email: user.email };
  after(() => sendPasswordChangedEmail(recipient));
  return json({ ok: true });
});

/* Confirms an email address with a single-use verification token (no sign in needed). */
export const verifyEmail = publicRoute(async (request, body) => {
  if (!isTokenFormat(body.token)) return fail(400, BAD_VERIFY_LINK, { code: "invalid_token" });
  const limited = await tokenLimited(request);
  if (limited) return limited;
  const userId = await consumeToken(body.token, "verify-email");
  const user = userId && (await User.findOne({ _id: userId, role: "user" }));
  if (!user) {
    await recordAttempt([tokenLimitKey(request)]);
    return fail(400, BAD_VERIFY_LINK, { code: "invalid_token" });
  }
  if (!user.emailVerifiedAt) {
    user.emailVerifiedAt = new Date();
    await user.save();
  }
  return json({ ok: true });
});

/* Sends a new confirmation link to the signed in customer. */
export const resendVerification = customerRoute(async (request, { session }) => {
  const user = await User.findById(session.user.id).lean();
  if (user.emailVerifiedAt) return json({ ok: true, alreadyVerified: true });
  if (!isEmailConfigured()) return fail(503, "We cannot send emails right now. Please contact our team to confirm your email.", { code: "email_unavailable" });
  const key = `verify:user:${session.user.id}`;
  const limit = await checkRateLimit([{ key, limit: 3 }]);
  if (limit.limited) return tooManyAttempts(limit.retryAfter);
  await recordAttempt([key]);
  const baseUrl = siteUrl(request);
  after(() => sendVerificationEmail(user, baseUrl));
  return json({ ok: true });
});

/* ---------- Account page ---------- */

const REVIEW_STATUS_LABEL = { Pending: "Awaiting approval", Approved: "Published", Rejected: "Not published" };

const profileOf = (user) => ({
  name: user.name,
  email: user.email,
  phone: user.phone ?? "",
  emailVerified: !!user.emailVerifiedAt,
  memberSince: user.createdAt,
});

// Enquiries are matched by email, so they are shown only once the customer has proved they own it.
// Internal admin notes and email delivery records are never included.
async function enquiriesOf(user) {
  if (!user.emailVerifiedAt) return [];
  const docs = await Enquiry.find({ email: user.email }).sort({ createdAt: -1 }).limit(50).select("type subject message status receivedAt").lean();
  return docs.map((e) => ({ id: String(e._id), type: e.type, subject: e.subject, message: (e.message ?? "").slice(0, 500), status: e.status, receivedAt: e.receivedAt }));
}

const toCustomerReview = (r) => ({
  id: String(r._id),
  trip: r.trip,
  rating: r.rating,
  text: r.text,
  status: REVIEW_STATUS_LABEL[r.status] ?? REVIEW_STATUS_LABEL.Pending,
  submittedAt: r.createdAt,
});

async function reviewsOf(userId) {
  const docs = await Review.find({ customer: userId }).sort({ createdAt: -1 }).limit(50).select("trip rating text status createdAt").lean();
  return docs.map(toCustomerReview);
}

export const getAccount = customerRoute(async (request, { session }) => {
  const user = await User.findById(session.user.id).lean();
  const [enquiries, reviews] = await Promise.all([enquiriesOf(user), reviewsOf(user._id)]);
  return json({ profile: profileOf(user), enquiries, reviews });
});

export const updateProfile = customerRoute(async (request, { session }) => {
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const name = validateName(body.name);
  const phone = validatePhone(body.phone);
  const fieldErrors = {};
  if (name.error) fieldErrors.name = name.error;
  if (phone.error) fieldErrors.phone = phone.error;
  if (Object.keys(fieldErrors).length) return validation(fieldErrors);
  // Only name and phone can change here; email, role and status are never taken from the body.
  const user = await User.findOneAndUpdate({ _id: session.user.id, role: "user" }, { $set: { name: name.value, phone: phone.value } }, { returnDocument: "after" }).lean();
  return json({ profile: profileOf(user) });
});

export const changePassword = customerRoute(async (request, { session }) => {
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const current = typeof body.currentPassword === "string" ? body.currentPassword : "";
  const next = typeof body.newPassword === "string" ? body.newPassword : "";
  const fieldErrors = {};
  if (!current) fieldErrors.currentPassword = "Enter your current password.";
  const nextError = validateNewPassword(next);
  if (nextError) fieldErrors.newPassword = nextError;
  else if (next === current) fieldErrors.newPassword = "Choose a new password that differs from your current one.";
  if (Object.keys(fieldErrors).length) return validation(fieldErrors);

  const key = `password:user:${session.user.id}`;
  const limit = await checkRateLimit([{ key, limit: 5 }]);
  if (limit.limited) return tooManyAttempts(limit.retryAfter);

  const user = await User.findById(session.user.id).select("+passwordHash");
  if (!(await verifyPassword(current, user.passwordHash))) {
    await recordAttempt([key]);
    return validation({ currentPassword: "Your current password is not correct." });
  }
  user.passwordHash = await hashPassword(next);
  user.passwordChangedAt = new Date();
  await user.save();
  // This device stays signed in; every other session is revoked, as are any open reset links.
  await Promise.all([Session.deleteMany({ user: user._id, _id: { $ne: session.sessionId } }), deleteUserTokens(user._id, "reset-password"), clearAttempts([key])]);
  const recipient = { name: user.name, email: user.email };
  after(() => sendPasswordChangedEmail(recipient));
  return json({ ok: true });
});

/* Reviews are saved as Pending and appear on the website only after an admin approves them. */
const MAX_PENDING_REVIEWS = 5;
const cleanText = (v, max) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");

export const submitReview = customerRoute(async (request, { session }) => {
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const user = await User.findById(session.user.id).lean();
  if (!user.emailVerifiedAt) return fail(403, "Please confirm your email address before writing a review.", { code: "unverified" });

  const values = { trip: cleanText(body.trip, 120), rating: Number(body.rating), text: cleanText(body.text, 2000) };
  const fieldErrors = {};
  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) fieldErrors.rating = "Choose a rating from 1 to 5.";
  if (values.text.length < 20) fieldErrors.text = "Please write at least 20 characters.";
  if (Object.keys(fieldErrors).length) return validation(fieldErrors);

  const key = `review:user:${session.user.id}`;
  const limit = await checkRateLimit([{ key, limit: 3 }]);
  if (limit.limited) return tooManyAttempts(limit.retryAfter);
  if ((await Review.countDocuments({ customer: user._id, status: "Pending" })) >= MAX_PENDING_REVIEWS)
    return fail(429, "You already have several reviews awaiting approval. Please wait until our team has looked at them.", { code: "too_many_pending" });
  await recordAttempt([key]);

  // Author name, status and owner are always set here; the browser cannot choose them.
  const review = await Review.create({ ...values, author: user.name, date: new Date().toISOString().slice(0, 10), status: "Pending", customer: user._id });
  return json({ review: toCustomerReview(review.toObject()) }, 201);
});
