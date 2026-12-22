import { escapeHtml } from "@/lib/content/richText";
import { headerText } from "@/lib/email/mailer";

// Branded, responsive HTML emails (forest green #0F2A24, golden yellow #F2B441, white). Table based
// with inline styles so they render in Gmail, Outlook and mobile apps. Every value is escaped.

const GREEN = "#0F2A24";
const GOLD = "#F2B441";
const ACCENT = "#2F7A55";
const FONT = "Poppins, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (value) => escapeHtml(String(value ?? ""));
const multiline = (value) => esc(value).replace(/\r?\n/g, "<br>");

// The official logo (public/images/brand/tripophile-logo-email.jpg, 256px square, shown at 64px).
// Email images need an absolute address, so it is used when SITE_URL is set; otherwise the text
// wordmark is shown, as before. Clients that block images show the "Tripophile" alt text.
function brandMark() {
  const base = process.env.SITE_URL?.trim().replace(/\/+$/, "");
  if (base && /^https?:\/\/[^\s/]+/.test(base)) {
    return `<a href="${esc(base)}" style="text-decoration:none;"><img src="${esc(base)}/images/brand/tripophile-logo-email.jpg" width="64" height="64" alt="Tripophile" style="display:block;width:64px;height:64px;border:0;border-radius:32px;font-size:20px;font-weight:600;color:#FFFFFF;"></a>`;
  }
  return `<span style="font-size:24px;font-weight:600;color:#FFFFFF;letter-spacing:-0.3px;">Trip<em style="font-weight:400;color:${GOLD};">ophile</em></span>`;
}

function layout({ preheader, heading, accent, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(heading)}</title>
<style>
  @media (max-width: 620px) { .container { width: 100% !important; } .pad { padding-left: 20px !important; padding-right: 20px !important; } .h1 { font-size: 24px !important; } }
</style>
</head>
<body style="margin:0;padding:0;background:#F4F6F3;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F6F3;">
  <tr><td align="center" style="padding:24px 12px;">
    <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:18px;overflow:hidden;">
      <tr><td class="pad" style="background:${GREEN};padding:28px 36px;font-family:${FONT};">
        ${brandMark()}
      </td></tr>
      <tr><td style="height:5px;line-height:5px;font-size:0;background:${GOLD};">&nbsp;</td></tr>
      <tr><td class="pad" style="padding:32px 36px 8px;font-family:${FONT};">
        <h1 class="h1" style="margin:0;font-size:28px;line-height:1.2;font-weight:700;color:${GREEN};">${esc(heading)}${accent ? ` <em style="font-weight:400;color:${ACCENT};">${esc(accent)}</em>` : ""}</h1>
      </td></tr>
      <tr><td class="pad" style="padding:8px 36px 32px;font-family:${FONT};font-size:15px;line-height:1.7;color:#3F524D;">
        ${body}
      </td></tr>
      <tr><td class="pad" style="background:${GREEN};padding:20px 36px;font-family:${FONT};font-size:12px;line-height:1.6;color:rgba(255,255,255,0.75);">
        Tripophile Adventures
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

const detailRows = (rows) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;border-top:1px solid #E3E8E5;">${rows
    .filter(([, value]) => String(value ?? "").trim())
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #E3E8E5;width:38%;vertical-align:top;font-size:13px;color:#6B7B76;">${esc(label)}</td><td style="padding:10px 0;border-bottom:1px solid #E3E8E5;vertical-align:top;font-size:14px;font-weight:600;color:${GREEN};word-break:break-word;">${multiline(value)}</td></tr>`
    )
    .join("")}</table>`;

const messageBox = (message) =>
  message ? `<div style="margin:8px 0 0;padding:16px 18px;background:#F7F9F6;border-left:4px solid ${GOLD};border-radius:8px;color:${GREEN};">${multiline(message)}</div>` : "";

const detailPairs = (enquiry) => {
  const d = enquiry.details ?? {};
  return [
    ["Organisation", d.organization],
    ["Partnership type", d.partnershipType],
    ["Interested in", d.interest],
    ["Destination", d.destination],
    ["Travelers", enquiry.travelers],
  ];
};

const formatReceived = (iso) => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }) + " IST";
};

/** Notification to the Tripophile team with the full enquiry. */
export function adminEnquiryEmail(enquiry) {
  const subject = headerText(`New ${enquiry.type} enquiry from ${enquiry.name}`);
  const rows = [["Name", enquiry.name], ["Email", enquiry.email], ["Phone", enquiry.phone], ["Enquiry type", enquiry.type], ...detailPairs(enquiry), ["Received", formatReceived(enquiry.receivedAt)]];
  const html = layout({
    preheader: `${enquiry.name} sent a ${enquiry.type} enquiry.`,
    heading: "New enquiry",
    accent: "received",
    body: `<p style="margin:0;">A new enquiry was submitted on the website. Reply to this email to answer the customer directly.</p>
      ${detailRows(rows)}
      <p style="margin:16px 0 0;font-size:13px;font-weight:600;color:${GREEN};">Message</p>
      ${messageBox(enquiry.message)}
      <p style="margin:20px 0 0;font-size:13px;color:#6B7B76;">This enquiry is saved in the admin dashboard under Enquiries.</p>`,
  });
  const text = [
    "New enquiry received on the Tripophile website.",
    "",
    ...rows.filter(([, v]) => String(v ?? "").trim()).map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    enquiry.message ?? "",
  ].join("\n");
  return { subject, html, text };
}

/** Confirmation to the customer. contact: { phone, email } from the website settings. */
export function customerConfirmationEmail(enquiry, contact = {}) {
  const firstName = headerText(enquiry.name, 60).split(" ")[0] || "there";
  const subject = "We received your enquiry | Tripophile";
  const contactLines = [contact.phone && `Phone: ${contact.phone}`, contact.email && `Email: ${contact.email}`].filter(Boolean);
  const html = layout({
    preheader: "Thank you for contacting Tripophile. Our team will get back to you soon.",
    heading: `Thank you, ${firstName}.`,
    accent: "We have your enquiry.",
    body: `<p style="margin:0;">Thank you for reaching out to Tripophile. Our team has received your ${esc(enquiry.type === "General" ? "" : enquiry.type + " ")}enquiry and will get back to you soon.</p>
      <p style="margin:20px 0 0;font-size:13px;font-weight:600;color:${GREEN};">Your message</p>
      ${messageBox(enquiry.message)}
      ${detailRows(detailPairs(enquiry))}
      ${
        contactLines.length
          ? `<p style="margin:16px 0 0;">Need to add something? Simply reply to this email${contact.phone ? ` or call us on <a href="tel:${esc(contact.phone.replace(/[^\d+]/g, ""))}" style="color:${ACCENT};font-weight:600;text-decoration:none;">${esc(contact.phone)}</a>` : ""}.</p>`
          : `<p style="margin:16px 0 0;">Need to add something? Simply reply to this email.</p>`
      }
      <p style="margin:24px 0 0;color:${GREEN};font-weight:600;">The Tripophile Team</p>`,
  });
  const text = [
    `Thank you, ${firstName}.`,
    "",
    "Thank you for reaching out to Tripophile. Our team has received your enquiry and will get back to you soon.",
    "",
    "Your message:",
    enquiry.message ?? "",
    "",
    ...contactLines,
    "",
    "The Tripophile Team",
  ].join("\n");
  return { subject, html, text };
}

/* Customer account emails. The link carries a one-time token, so it is shown once and never logged. */

const actionButton = (label, url) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;"><tr><td style="border-radius:999px;background:${GOLD};">
    <a href="${esc(url)}" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:600;color:${GREEN};text-decoration:none;border-radius:999px;">${esc(label)}</a>
  </td></tr></table>`;

function accountEmail({ name, subject, preheader, heading, accent, intro, action, note }) {
  const firstName = headerText(name, 60).split(" ")[0] || "there";
  const html = layout({
    preheader,
    heading,
    accent,
    body: `<p style="margin:0;">Hi ${esc(firstName)},</p>
      <p style="margin:12px 0 0;">${esc(intro)}</p>
      ${action ? actionButton(action.label, action.url) : ""}
      ${action ? `<p style="margin:0;font-size:13px;color:#6B7B76;">If the button does not work, copy this link into your browser:<br><span style="word-break:break-all;color:${ACCENT};">${esc(action.url)}</span></p>` : ""}
      <p style="margin:20px 0 0;font-size:13px;color:#6B7B76;">${esc(note)}</p>
      <p style="margin:24px 0 0;color:${GREEN};font-weight:600;">The Tripophile Team</p>`,
  });
  const text = [`Hi ${firstName},`, "", intro, ...(action ? ["", `${action.label}: ${action.url}`] : []), "", note, "", "The Tripophile Team"].join("\n");
  return { subject, html, text };
}

export const verificationEmail = (user, url) =>
  accountEmail({
    name: user.name,
    subject: "Confirm your email | Tripophile",
    preheader: "Confirm your email address to finish setting up your Tripophile account.",
    heading: "Confirm your",
    accent: "email.",
    intro: "Thank you for creating a Tripophile account. Please confirm that this is your email address.",
    action: { label: "Confirm my email", url },
    note: "This link works once and expires in 24 hours. If you did not create an account, you can ignore this email.",
  });

export const passwordResetEmail = (user, url) =>
  accountEmail({
    name: user.name,
    subject: "Reset your password | Tripophile",
    preheader: "Use this link to choose a new password for your Tripophile account.",
    heading: "Reset your",
    accent: "password.",
    intro: "We received a request to reset the password for your Tripophile account. Choose a new password with the link below.",
    action: { label: "Choose a new password", url },
    note: "This link works once and expires in 30 minutes. If you did not ask for a reset, you can ignore this email and your password stays the same.",
  });

export const passwordChangedEmail = (user) =>
  accountEmail({
    name: user.name,
    subject: "Your password was changed | Tripophile",
    preheader: "The password for your Tripophile account was just changed.",
    heading: "Password",
    accent: "changed.",
    intro: "The password for your Tripophile account was just changed and you were signed out on your other devices.",
    note: "If this was not you, reset your password straight away from the sign in window and contact our team.",
  });
