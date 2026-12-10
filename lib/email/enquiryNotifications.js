import "server-only";
import { connectToDatabase } from "@/lib/mongodb";
import { mergeSettings } from "@/lib/content/settings";
import { adminAddress, isEmailConfigured, isValidAddress, sendEmail } from "@/lib/email/mailer";
import { adminEnquiryEmail, customerConfirmationEmail } from "@/lib/email/templates";
import Enquiry from "@/models/Enquiry";
import Setting from "@/models/Setting";

// Sends the admin notification and the customer confirmation for a saved enquiry and records the
// outcome on the enquiry (shown in the admin dashboard). Runs after the response has been sent, so a
// slow or blocked SMTP server never affects the website. Never throws.

const pendingDelivery = () => ({ status: "pending", at: null, error: "", attempts: 0 });
/** Initial delivery record for a new enquiry. */
export const newEmailDelivery = () => ({ admin: pendingDelivery(), customer: pendingDelivery() });

// Claims one notification: only a "pending" record can move to "sending", so concurrent or repeated
// calls can never send the same email twice.
const claim = (id, who) =>
  Enquiry.findOneAndUpdate(
    { _id: id, [`emailDelivery.${who}.status`]: "pending" },
    { $set: { [`emailDelivery.${who}.status`]: "sending" }, $inc: { [`emailDelivery.${who}.attempts`]: 1 } },
    { returnDocument: "after" }
  ).lean();

const finish = (id, who, status, error = "") =>
  Enquiry.updateOne({ _id: id }, { $set: { [`emailDelivery.${who}.status`]: status, [`emailDelivery.${who}.at`]: new Date(), [`emailDelivery.${who}.error`]: error } });

async function deliver(id, who, build) {
  const enquiry = await claim(id, who);
  if (!enquiry) return null; // already handled
  const plan = await build(enquiry);
  if (plan.skip) {
    await finish(id, who, "skipped", plan.skip);
    return "skipped";
  }
  const result = await sendEmail(plan.message);
  await finish(id, who, result.ok ? "sent" : "failed", result.ok ? "" : result.error);
  return result.ok ? "sent" : "failed";
}

export async function notifyEnquiry(enquiryId) {
  try {
    await connectToDatabase();
    const settings = mergeSettings(await Setting.findOne({ key: "site" }).lean());
    const configured = isEmailConfigured();

    const admin = await deliver(enquiryId, "admin", (enquiry) => {
      if (!configured) return { skip: "NOT_CONFIGURED" };
      if (!settings.notifications.newEnquiry) return { skip: "TURNED_OFF" }; // Settings > Notifications
      const to = adminAddress();
      if (!to) return { skip: "NO_ADMIN_EMAIL" };
      return { message: { to, replyTo: enquiry.email, ...adminEnquiryEmail(enquiry) } };
    });

    const customer = await deliver(enquiryId, "customer", (enquiry) => {
      if (!configured) return { skip: "NOT_CONFIGURED" };
      if (!isValidAddress(enquiry.email)) return { skip: "INVALID_RECIPIENT" };
      const replyTo = isValidAddress(settings.contact.email) ? settings.contact.email : undefined;
      return { message: { to: enquiry.email, replyTo, ...customerConfirmationEmail(enquiry, settings.contact) } };
    });
    return { admin, customer };
  } catch (error) {
    console.error(`[email] enquiry notification error: ${error?.code ?? error?.name ?? "unknown"}`);
    return null;
  }
}
