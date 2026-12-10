import { createHash } from "node:crypto";
import { after } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { newEmailDelivery, notifyEnquiry } from "@/lib/email/enquiryNotifications";
import { checkRateLimit, checkSameOrigin, clientIp, fail, json, readJson, recordAttempt, serverError, tooManyAttempts } from "@/lib/auth/request";
import Enquiry from "@/models/Enquiry";

// Public enquiry submissions (Contact page, Build My Trip, partnership form). Stored privately in
// MongoDB; only the admin API can read them. Same-origin JSON only, and rate limited per IP.
// The enquiry is saved first; the admin and customer emails are sent after the response (see
// lib/email/enquiryNotifications.js), so email problems never lose an enquiry or slow the form.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMIT_PER_WINDOW = 8; // per IP address per 15 minutes
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // an identical resubmission within 10 minutes is ignored
const KINDS = { contact: "General", "build-my-trip": "Build My Trip", partnership: "Partnership" };
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request) {
  const blocked = checkSameOrigin(request);
  if (blocked) return blocked;
  const body = await readJson(request, 20_000);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });

  const kind = Object.hasOwn(KINDS, body.kind) ? body.kind : "contact";
  const values = {
    name: text(body.name, 120),
    email: text(body.email, 254).toLowerCase(),
    phone: text(body.phone, 40),
    message: text(body.message, 5000),
  };
  const fieldErrors = {};
  if (!values.name) fieldErrors.name = "Please enter your full name.";
  if (!EMAIL.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (!values.message) fieldErrors.message = "Please tell us a little about your plans.";
  if (Object.keys(fieldErrors).length) return fail(400, "Please check the highlighted fields.", { code: "validation", fieldErrors });

  const details =
    kind === "partnership"
      ? { organization: text(body.organization, 200), partnershipType: text(body.partnershipType, 120) }
      : { interest: text(body.interest, 120), destination: text(body.destination, 120) };
  const subject = Object.values(details).filter(Boolean).join(", ");

  try {
    await connectToDatabase();
    const key = `enquiry:ip:${clientIp(request)}`;
    const limit = await checkRateLimit([{ key, limit: LIMIT_PER_WINDOW }]);
    if (limit.limited) return tooManyAttempts(limit.retryAfter);
    await recordAttempt([key]);

    // A double click or repeated submit of the same enquiry is accepted but not stored or emailed again.
    const fingerprint = createHash("sha256").update([values.email, kind, values.message.replace(/\s+/g, " ").toLowerCase()].join("\n")).digest("hex");
    const duplicate = await Enquiry.exists({ fingerprint, createdAt: { $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) } });
    if (duplicate) return json({ ok: true, duplicate: true }, 200);

    const enquiry = await Enquiry.create({ ...values, type: KINDS[kind], subject, details, status: "New", receivedAt: new Date().toISOString(), fingerprint, emailDelivery: newEmailDelivery() });
    after(() => notifyEnquiry(enquiry._id));
    return json({ ok: true }, 201);
  } catch (error) {
    return serverError(error, "enquiries");
  }
}
