import { randomUUID } from "node:crypto";
import { sanitizeRichText } from "@/lib/content/richText";

// Server-side request cleaning driven by the same field definitions the admin forms use
// (editor schemas and dialog field lists). Only known fields are kept, every value is coerced to
// its field type, select values must be one of the options, rich text is sanitized, and images must
// point at permanent storage. Unknown keys (including role, _id, createdAt...) are ignored.

const LIMITS = { text: 300, slug: 120, select: 120, date: 10, textarea: 10_000, tel: 40, email: 254, url: 500 };
const MAX_ROWS = 200;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// Permanent image addresses only: uploaded media, local project files or the configured photo host.
export const SAFE_IMAGE_URL = /^(\/(?!\/)[^\s"'<>\\]*|https:\/\/images\.unsplash\.com\/[^\s"'<>\\]*)$/;

const str = (value, max) => (typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0, max) : "");

export function cleanImage(value) {
  if (!value || typeof value !== "object") return null;
  const url = str(value.url, 1000);
  if (!SAFE_IMAGE_URL.test(url)) return null;
  const image = { id: str(value.id, 80) || randomUUID(), url, name: str(value.name, 200), alt: str(value.alt, 300) };
  const mediaId = str(value.mediaId, 40);
  if (mediaId) image.mediaId = mediaId;
  return image;
}

function cleanValue(field, value) {
  switch (field.type) {
    case "richtext":
      return sanitizeRichText(typeof value === "string" ? value : "");
    case "number": {
      if (value === "" || value == null) return null;
      const n = Number(value);
      return Number.isFinite(n) && n >= 0 ? n : null;
    }
    case "image":
      return cleanImage(value);
    case "gallery":
      return Array.isArray(value) ? value.slice(0, 60).map(cleanImage).filter(Boolean) : [];
    case "repeater":
      return Array.isArray(value)
        ? value.slice(0, MAX_ROWS).filter((row) => row && typeof row === "object").map((row) => {
            const clean = { _id: str(row._id, 80) || randomUUID() };
            for (const sub of field.fields) clean[sub.name] = cleanValue(sub, row[sub.name]);
            return clean;
          })
        : [];
    case "select": {
      const v = str(value, LIMITS.select);
      // Options are plain strings or { value, label }.
      return field.options.some((o) => (typeof o === "object" ? o.value : o) === v) ? v : "";
    }
    case "slug": {
      const v = str(value, LIMITS.slug).toLowerCase();
      return SLUG.test(v) ? v : "";
    }
    case "date": {
      const v = str(value, LIMITS.date);
      return DATE.test(v) && !Number.isNaN(Date.parse(v)) ? v : "";
    }
    case "switch":
      return value === true;
    case "checklist": {
      // Option values can be added at runtime (e.g. region categories), so any slug shaped value is kept.
      const values = Array.isArray(value) ? value.map((v) => str(v, LIMITS.slug).toLowerCase()).filter((v) => SLUG.test(v)) : [];
      return [...new Set(values)].slice(0, 30);
    }
    default:
      return str(value, LIMITS[field.type] ?? LIMITS.text);
  }
}

/** Flattened field list of an editor schema ({ sections }) or a plain field array. */
export const fieldsOf = (schema) => (Array.isArray(schema) ? schema : schema.sections.flatMap((s) => s.fields));

/**
 * Cleans a request body against a field list. With `partial`, only fields present in the body are
 * returned (for updates such as changing a status).
 */
export function cleanFields(fields, body, { partial = false } = {}) {
  const out = {};
  for (const field of fields) {
    if (partial && !(field.name in (body ?? {}))) continue;
    out[field.name] = cleanValue(field, body?.[field.name]);
  }
  return out;
}

/** Required field and format errors for content being published. Returns { name: message }. */
export function requiredErrors(fields, values) {
  const errors = {};
  for (const field of fields) {
    const v = values[field.name];
    const empty = v == null || v === "" || (Array.isArray(v) && v.length === 0) || (field.type === "richtext" && !/[^\s]/.test(v.replace(/<[^>]*>|&nbsp;/g, "")) && !/<img\s/.test(v));
    if (field.required && empty) errors[field.name] = field.type === "image" ? "Add an image." : `${field.label} is required.`;
    else if (field.type === "slug" && field.required && !v) errors[field.name] = "Use lowercase letters, numbers and single hyphens only.";
  }
  return errors;
}
