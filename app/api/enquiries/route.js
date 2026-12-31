import { createHash } from "node:crypto";
import { after } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { newEmailDelivery, notifyEnquiry } from "@/lib/email/enquiryNotifications";
import { checkSameOrigin, clientIp, fail, json, readJson, reserveAttempt, serverError, tooManyAttempts } from "@/lib/auth/request";
import Enquiry from "@/models/Enquiry";
import { getOpenDeparture, getOpenDestination, getOpenPackage, getOpenTrek } from "@/lib/content/public";

// Public enquiry submissions (Contact page, detail page forms, Build My Trip, partnership form). Stored privately in
// MongoDB; only the admin API can read them. Same-origin JSON only, and rate limited per IP.
// The enquiry is saved first; the admin and customer emails are sent after the response (see
// lib/email/enquiryNotifications.js), so email problems never lose an enquiry or slow the form.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMIT_PER_WINDOW = 8; // per IP address per 15 minutes
// Per email address too: each enquiry emails a confirmation to it, which must not be usable to flood someone.
const LIMIT_PER_EMAIL = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // an identical resubmission within 10 minutes is ignored
const KINDS = { contact: "General", "build-my-trip": "Build My Trip", partnership: "Partnership" };
const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const OBJECT_ID = /^[a-f0-9]{24}$/;
const PACKAGE_SLUG = /^[a-z0-9][a-z0-9-]{0,119}$/; // also trek and destination slugs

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

  const wantsDeparture = kind === "contact" && body.departure != null && body.departure !== "";

  try {
    await connectToDatabase();
    const limit = await reserveAttempt([
      { key: `enquiry:ip:${clientIp(request)}`, limit: LIMIT_PER_WINDOW },
      { key: `enquiry:email:${values.email}`, limit: LIMIT_PER_EMAIL },
    ]);
    if (limit.limited) return tooManyAttempts(limit.retryAfter);

    // A chosen departure (admin Departures) must be published, upcoming and still taking bookings.
    const departure = wantsDeparture && typeof body.departure === "string" && OBJECT_ID.test(body.departure) ? await getOpenDeparture(body.departure) : null;
    if (wantsDeparture && !departure) {
      const message = "This departure is no longer open for enquiries. Choose another date on the trek page or send a general enquiry.";
      return fail(400, message, { code: "departure_closed", fieldErrors: { departure: message } });
    }
    // A tour package (admin Packages) must be published, on a published destination.
    const wantsPackage = kind === "contact" && !wantsDeparture && body.package != null && body.package !== "";
    const tourPackage = wantsPackage && typeof body.package === "string" && PACKAGE_SLUG.test(body.package) ? await getOpenPackage(body.package) : null;
    if (wantsPackage && !tourPackage) {
      const message = "This package is no longer available. You can still send a general enquiry.";
      return fail(400, message, { code: "package_unavailable", fieldErrors: { package: message } });
    }
    // The trek or destination of the detail page the form is on (published, or the enquiry is refused).
    const wantsTrek = kind === "contact" && !wantsDeparture && !wantsPackage && body.trek != null && body.trek !== "";
    const trek = wantsTrek && typeof body.trek === "string" && PACKAGE_SLUG.test(body.trek) ? await getOpenTrek(body.trek) : null;
    const wantsDestination = kind === "contact" && !wantsDeparture && !wantsPackage && !wantsTrek && body.destinationSlug != null && body.destinationSlug !== "";
    const place = wantsDestination && typeof body.destinationSlug === "string" && PACKAGE_SLUG.test(body.destinationSlug) ? await getOpenDestination(body.destinationSlug) : null;
    if ((wantsTrek && !trek) || (wantsDestination && !place)) {
      const message = `This ${wantsTrek ? "trek" : "destination"} is no longer available. You can still send a general enquiry.`;
      return fail(400, message, { code: "trip_unavailable", fieldErrors: { [wantsTrek ? "trek" : "destinationSlug"]: message } });
    }
    // The departure, package, trek or destination is shown as "Interested in" in the admin inbox and the
    // notification emails.
    const details =
      kind === "partnership"
        ? { organization: text(body.organization, 200), partnershipType: text(body.partnershipType, 120) }
        : tourPackage
          ? { interest: tourPackage.label, destination: tourPackage.destinationName }
          : trek
            ? { interest: trek.label, destination: trek.region }
            : place
              ? { interest: `${place.label} trip`, destination: place.label }
              : { interest: departure ? departure.label : text(body.interest, 120), destination: text(body.destination, 120) };
    const subject = Object.values(details).filter(Boolean).join(", ");
    if (departure) details.departureId = departure.id;
    if (tourPackage) details.packageSlug = tourPackage.id;
    if (trek) details.trekSlug = trek.id;
    if (place) details.destinationSlug = place.id;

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
