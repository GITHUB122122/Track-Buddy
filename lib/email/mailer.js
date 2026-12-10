import "server-only";
import nodemailer from "nodemailer";

// Reusable email service (Nodemailer over Gmail SMTP by default). Credentials come from the
// environment and are never logged or returned: failures are reported as short error codes only.
//   EMAIL_USER, EMAIL_PASS (Gmail app password), ADMIN_EMAIL
//   optional EMAIL_SMTP_HOST / EMAIL_SMTP_PORT for another SMTP provider

const TIMEOUTS = { connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 20_000 };
// Strict single address: no spaces, commas, angle brackets, quotes or line breaks (header injection).
const ADDRESS = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export const isValidAddress = (value) => typeof value === "string" && value.length <= 254 && ADDRESS.test(value);
/** Removes line breaks and control characters from text used in email headers (subject, names). */
export const headerText = (value, max = 150) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const env = (name) => (process.env[name] ?? "").trim();

/** True when sender credentials are configured (the website works without them). */
export const isEmailConfigured = () => !!env("EMAIL_USER") && !!env("EMAIL_PASS") && isValidAddress(env("EMAIL_USER"));
export const adminAddress = () => (isValidAddress(env("ADMIN_EMAIL")) ? env("ADMIN_EMAIL") : null);

let transport = null;
function getTransport() {
  if (transport) return transport;
  const host = env("EMAIL_SMTP_HOST") || "smtp.gmail.com";
  const port = Number(env("EMAIL_SMTP_PORT")) || 465;
  transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: env("EMAIL_USER"), pass: env("EMAIL_PASS") },
    ...TIMEOUTS,
    logger: false,
    debug: false,
  });
  return transport;
}

// Short, credential free description of a failure for the admin dashboard and server log.
function errorCode(error) {
  const code = typeof error?.code === "string" ? error.code : "";
  const status = Number.isInteger(error?.responseCode) ? ` ${error.responseCode}` : "";
  return (code || "ESEND") + status;
}

/**
 * Sends one email. Returns { ok: true } or { ok: false, error } and never throws.
 * message: { to, subject, html, text, replyTo? }
 */
export async function sendEmail({ to, subject, html, text, replyTo }) {
  if (!isEmailConfigured()) return { ok: false, error: "NOT_CONFIGURED" };
  if (!isValidAddress(to)) return { ok: false, error: "INVALID_RECIPIENT" };
  try {
    await getTransport().sendMail({
      from: { name: "Tripophile", address: env("EMAIL_USER") },
      to,
      ...(replyTo && isValidAddress(replyTo) ? { replyTo } : {}),
      subject: headerText(subject, 200),
      html,
      text,
      disableFileAccess: true, // templates never reference local files or URLs to fetch
      disableUrlAccess: true,
    });
    return { ok: true };
  } catch (error) {
    const code = errorCode(error);
    console.error(`[email] delivery failed: ${code}`);
    return { ok: false, error: code };
  }
}
