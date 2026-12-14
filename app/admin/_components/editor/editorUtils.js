// Helpers shared by the content editor components.

export const inputClass =
  "w-full rounded-lg border border-[#0F2A24]/15 bg-white px-3 py-2 text-sm text-[#0F2A24] outline-none transition-colors placeholder:text-[#0F2A24]/35 focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15 aria-[invalid=true]:border-[#B42318] aria-[invalid=true]:focus:ring-[#B42318]/15";

export const iconButtonClass =
  "grid h-8 w-8 place-items-center rounded-lg text-[#0F2A24]/60 transition-colors hover:bg-[#0F2A24]/6 hover:text-[#0F2A24] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B441] disabled:pointer-events-none disabled:opacity-30";

let counter = 0;
export const uid = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export const slugify = (text = "") =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Empty value for a field type. */
export const emptyValue = (field) => {
  if (field.type === "gallery" || field.type === "repeater" || field.type === "checklist") return [];
  if (field.type === "image") return null;
  if (field.defaultValue !== undefined) return field.defaultValue;
  if (field.type === "switch") return false;
  return "";
};

export const emptyItem = (fields) => {
  const item = { _id: uid() };
  fields.forEach((f) => (item[f.name] = emptyValue(f)));
  return item;
};

export const initialValues = (schema) => {
  const values = {};
  schema.sections.forEach((s) => s.fields.forEach((f) => (values[f.name] = emptyValue(f))));
  return values;
};

const richTextIsEmpty = (html) => !html || !html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();

export const isEmpty = (field, value) => {
  if (field.type === "richtext") return richTextIsEmpty(value);
  if (Array.isArray(value)) return value.length === 0;
  return value == null || String(value).trim() === "";
};

/**
 * Images are uploaded to the media library (MongoDB GridFS) as soon as they are picked, and content
 * stores the permanent /api/media/<id> address, never a temporary browser URL.
 */
export const ACCEPTED_IMAGES = "image/jpeg,image/png,image/webp,image/avif,image/gif";
export const MAX_IMAGE_MB = 15;

/** Editor image value for a media library item. */
export const mediaToImage = (media) => ({ id: uid(), url: media.url, name: media.name, alt: media.alt ?? "", mediaId: media.id });

/** Required-field and format checks used before publishing. Returns { fieldName: message }. */
export const validate = (schema, values) => {
  const errors = {};
  schema.sections.forEach((section) =>
    section.fields.forEach((field) => {
      const value = values[field.name];
      if (field.required && isEmpty(field, value)) {
        errors[field.name] = field.type === "image" ? "Add an image." : `${field.label} is required.`;
      } else if (field.type === "slug" && value && !SLUG_PATTERN.test(value)) {
        errors[field.name] = "Use lowercase letters, numbers and single hyphens only.";
      } else if (field.type === "number" && value !== "" && !(Number(value) > 0)) {
        errors[field.name] = "Enter an amount greater than zero.";
      }
    })
  );
  return errors;
};

/** Known values plus the values already used by saved items, without case duplicates, sorted. */
export function usedValues(base = [], items = [], key) {
  const seen = new Map();
  for (const value of [...base, ...items.map((it) => String(it?.[key] ?? "").replace(/\s+/g, " ").trim())]) {
    if (value && !seen.has(value.toLowerCase())) seen.set(value.toLowerCase(), value);
  }
  return [...seen.values()].sort((a, b) => a.localeCompare(b));
}

/**
 * Adds the values used by saved items to fields with `suggestions`.
 * type.suggestFrom: { field: collection } (same field name) or { field: { collection, key } }.
 */
export function withItemSuggestions(schema, suggestFrom, data) {
  if (!suggestFrom) return schema;
  const source = (name) => {
    const s = suggestFrom[name];
    return typeof s === "string" ? { collection: s, key: name } : s;
  };
  return {
    ...schema,
    sections: schema.sections.map((section) => ({
      ...section,
      fields: section.fields.map((field) => {
        const s = source(field.name);
        return s ? { ...field, suggestions: usedValues(field.suggestions, data?.[s.collection], s.key) } : field;
      }),
    })),
  };
}
