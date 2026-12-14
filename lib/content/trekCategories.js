import { regionSlug } from "@/lib/content/paths";

// Trail categories used by the regional trekking pages (explorer filters and "Choose your kind of
// trail" cards). A trek stores category ids; a region can add its own categories in the admin
// (Trek Regions), and the id of a category is always the slug of its label.

export const DEFAULT_TREK_CATEGORIES = [
  { id: "winter-treks", label: "Winter Treks" },
  { id: "meadow-trails", label: "Meadow Trails" },
  { id: "weekend-treks", label: "Weekend Treks" },
  { id: "forest-trails", label: "Forest Trails" },
  { id: "valley-experiences", label: "Valley Experiences" },
];

/** "Winter Treks" -> "winter-treks". */
export const categoryId = (label) => regionSlug(label);

const humanize = (id) => String(id).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Ordered, de-duplicated categories: the given labels first, then the defaults, then any id in
 * `usedIds` that has no label yet (shown with a readable name).
 */
export function mergeCategories(labels = [], usedIds = []) {
  const out = new Map();
  for (const label of labels) {
    const text = String(label ?? "").replace(/\s+/g, " ").trim();
    const id = categoryId(text);
    if (id && !out.has(id)) out.set(id, { id, label: text });
  }
  for (const c of DEFAULT_TREK_CATEGORIES) if (!out.has(c.id)) out.set(c.id, c);
  for (const id of usedIds) if (id && !out.has(id)) out.set(id, { id, label: humanize(id) });
  return [...out.values()];
}
