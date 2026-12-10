import { contact } from "@/data/site";

// Website settings: defaults (the current site values), cleaning for admin saves, and the public
// subset the website may read. Notification preferences and the enquiry email stay private.

const SITE_DEFAULTS = {
  company: { name: "Tripophile Adventures", tagline: "", about: "" },
  contact: { phone: contact.phone, email: contact.email, address: contact.address, whatsapp: "" },
  social: { instagram: "", facebook: "", youtube: "", linkedin: "", x: "" },
  website: {
    metaTitle: "Tripophile, small group Himalayan treks & adventures",
    metaDescription: "Handpicked Himalayan treks, snow expeditions and road trips with certified leaders and groups capped at fourteen.",
    enquiryEmail: contact.email,
    maintenanceMode: false,
  },
  notifications: { newEnquiry: true, newReview: true, weeklySummary: false },
};

export const defaultSettings = () => structuredClone(SITE_DEFAULTS);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https:\/\/[^\s"'<>]+$/i;
const text = (v, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Cleans a full settings object from the admin. Returns { values, fieldErrors } (keys "section.name"). */
export function cleanSettings(body) {
  const fieldErrors = {};
  const b = body ?? {};
  const values = {
    company: { name: text(b.company?.name, 120), tagline: text(b.company?.tagline, 200), about: text(b.company?.about, 2000) },
    contact: {
      phone: text(b.contact?.phone, 40),
      whatsapp: text(b.contact?.whatsapp, 40),
      email: text(b.contact?.email, 254),
      address: text(b.contact?.address, 300),
    },
    social: Object.fromEntries(["instagram", "facebook", "youtube", "linkedin", "x"].map((k) => [k, text(b.social?.[k], 500)])),
    website: {
      metaTitle: text(b.website?.metaTitle, 200),
      metaDescription: text(b.website?.metaDescription, 500),
      enquiryEmail: text(b.website?.enquiryEmail, 254),
      maintenanceMode: b.website?.maintenanceMode === true,
    },
    notifications: Object.fromEntries(["newEnquiry", "newReview", "weeklySummary"].map((k) => [k, b.notifications?.[k] === true])),
  };
  if (!values.company.name) fieldErrors["company.name"] = "Company name is required.";
  for (const key of ["contact.email", "website.enquiryEmail"]) {
    const [s, n] = key.split(".");
    if (values[s][n] && !EMAIL.test(values[s][n])) fieldErrors[key] = "Enter a valid email address.";
  }
  for (const [k, v] of Object.entries(values.social)) if (v && !URL_PATTERN.test(v)) fieldErrors[`social.${k}`] = "Enter a full https:// address.";
  return { values, fieldErrors };
}

/** Stored settings merged over the defaults. */
export const mergeSettings = (doc) => {
  const base = defaultSettings();
  if (!doc) return base;
  for (const section of Object.keys(base)) base[section] = { ...base[section], ...(doc[section] ?? {}) };
  return base;
};

/** Only what public pages may show. */
export const publicSettings = (all) => ({
  company: all.company,
  contact: all.contact,
  social: all.social,
  website: { metaTitle: all.website.metaTitle, metaDescription: all.website.metaDescription },
});
