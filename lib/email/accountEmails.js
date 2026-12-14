import "server-only";
import { connectToDatabase } from "@/lib/mongodb";
import { issueToken } from "@/lib/auth/accountTokens";
import { isEmailConfigured, sendEmail } from "@/lib/email/mailer";
import { passwordChangedEmail, passwordResetEmail, verificationEmail } from "@/lib/email/templates";

// Customer account emails, sent with the shared Nodemailer service after the response (next/server
// `after`), so a slow or blocked SMTP connection never delays or fails the request. This matters on
// Render's free plan, which blocks the usual SMTP ports: set EMAIL_SMTP_HOST and EMAIL_SMTP_PORT to a
// provider that accepts port 2525, or verify customers by hand in Admin > Customers.
// The token travels in the link's #fragment, so browsers never send it to the server in a page
// request, access logs or Referer headers. Never throws; never logs tokens, links or addresses.

async function deliver(kind, build) {
  try {
    if (!isEmailConfigured()) {
      console.warn(`[email] ${kind} not sent: NOT_CONFIGURED`);
      return false;
    }
    await connectToDatabase();
    const message = await build();
    if (!message) return false;
    const result = await sendEmail(message);
    if (!result.ok) console.error(`[email] ${kind} not sent: ${result.error}`);
    return result.ok;
  } catch (error) {
    console.error(`[email] ${kind} error: ${error?.code ?? error?.name ?? "unknown"}`);
    return false;
  }
}

const noUrl = (kind) => {
  console.error(`[email] ${kind} not sent: NO_APP_URL`);
  return null;
};

/** Issues a fresh verification token and emails the link. baseUrl comes from siteUrl(request). */
export const sendVerificationEmail = (user, baseUrl) =>
  deliver("verification", async () => {
    if (!baseUrl) return noUrl("verification");
    const token = await issueToken(user._id, "verify-email");
    return { to: user.email, ...verificationEmail(user, `${baseUrl}/account/verify-email#token=${token}`) };
  });

export const sendPasswordResetEmail = (user, baseUrl) =>
  deliver("password reset", async () => {
    if (!baseUrl) return noUrl("password reset");
    const token = await issueToken(user._id, "reset-password");
    return { to: user.email, ...passwordResetEmail(user, `${baseUrl}/account/reset-password#token=${token}`) };
  });

export const sendPasswordChangedEmail = (user) => deliver("password changed", async () => ({ to: user.email, ...passwordChangedEmail(user) }));
