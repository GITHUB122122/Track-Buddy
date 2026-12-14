// Page-based content types (treks, destinations, blogs): list columns, filters, editor schema,
// routes and preview template. ContentListPage, ContentEditorPage and the dashboard read this,
// so a new content type only needs an entry here, a schema and its three small route files.

import { blogEditor, destinationEditor, trekEditor, trekRegionEditor } from "@/app/admin/_data/editorSchemas";
import { formatCurrency } from "@/app/admin/_components/format";
import { mergeCategories } from "@/lib/content/trekCategories";

const regionOptions = trekEditor.sections.flatMap((s) => s.fields).find((f) => f.name === "region").suggestions;

/** Trek category checklist: default categories, categories added to regions, and any already used. */
function withCategoryOptions(schema, data) {
  const labels = (data?.trekRegions ?? []).flatMap((r) => (r.categories ?? []).map((c) => c?.label));
  const used = (data?.treks ?? []).flatMap((t) => t.categories ?? []);
  const options = mergeCategories(labels, used).map((c) => ({ value: c.id, label: c.label }));
  return {
    ...schema,
    sections: schema.sections.map((s) => ({ ...s, fields: s.fields.map((f) => (f.type === "checklist" && f.name === "categories" ? { ...f, options } : f)) })),
  };
}
const blogCategoryOptions = blogEditor.sections.flatMap((s) => s.fields).find((f) => f.name === "category").options;

export const contentTypes = {
  treks: {
    collection: "treks",
    singular: "trek",
    title: "Treks",
    description: "Trek listings shown on the regional trekking pages.",
    basePath: "/admin/treks",
    schema: trekEditor,
    suggestFrom: { region: "treks" }, // the Region field also suggests regions used by saved treks
    prepareSchema: withCategoryOptions,
    previewType: "trek",
    titleKey: "name",
    imageKey: "cover",
    descriptionKey: "summary",
    categoryKey: "region",
    categoryLabel: "Region",
    searchKeys: ["name", "region", "summary", "location"],
    filters: [
      { key: "region", label: "All regions", options: regionOptions, includeUsed: true },
      { key: "status", label: "All statuses", options: ["Published", "Draft"] },
    ],
    extraColumns: [
      { key: "duration", label: "Duration", hideBelow: "lg" },
      { key: "price", label: "Price", hideBelow: "md", render: (item) => formatCurrency(item.price) },
    ],
  },
  trekRegions: {
    collection: "trekRegions",
    singular: "trek region",
    title: "Trek Regions",
    description: "Hero, quick facts, trail categories and FAQs of each regional trekking page.",
    basePath: "/admin/trek-regions",
    schema: trekRegionEditor,
    suggestFrom: { name: { collection: "treks", key: "region" } }, // suggests the regions used by treks
    previewType: "trekRegion",
    previewContext: (data) => ({ treks: data?.treks ?? [] }),
    titleKey: "name",
    imageKey: "heroImage",
    descriptionKey: "heroDescription",
    categoryKey: "slug",
    categoryLabel: "Page",
    searchKeys: ["name", "heroDescription"],
    filters: [{ key: "status", label: "All statuses", options: ["Published", "Draft"] }],
    extraColumns: [],
  },
  destinations: {
    collection: "destinations",
    singular: "destination",
    title: "Destinations",
    description: "Destination pages with hero, quick facts, seasons and FAQs.",
    basePath: "/admin/destinations",
    schema: destinationEditor,
    suggestFrom: { trekRegion: { collection: "treks", key: "region" } }, // suggests the regions used by treks
    previewType: "destination",
    previewContext: (data) => ({ treks: data?.treks ?? [] }), // the preview shows the trek carousel too
    titleKey: "name",
    imageKey: "heroImage",
    descriptionKey: "summary",
    categoryKey: "region",
    categoryLabel: "Region",
    searchKeys: ["name", "region", "location", "summary"],
    filters: [{ key: "status", label: "All statuses", options: ["Published", "Draft"] }],
    extraColumns: [{ key: "location", label: "Location", hideBelow: "lg" }],
  },
  blogs: {
    collection: "blogs",
    singular: "blog",
    title: "Blogs",
    description: "Articles in the Tripophile journal.",
    basePath: "/admin/blogs",
    schema: blogEditor,
    previewType: "blog",
    titleKey: "title",
    imageKey: "cover",
    descriptionKey: "excerpt",
    categoryKey: "category",
    categoryLabel: "Category",
    searchKeys: ["title", "excerpt", "category", "author"],
    filters: [
      { key: "category", label: "All categories", options: blogCategoryOptions },
      { key: "status", label: "All statuses", options: ["Published", "Draft"] },
    ],
    extraColumns: [{ key: "author", label: "Author", hideBelow: "lg", render: (item) => item.author || <span className="text-[#0F2A24]/40">Not set</span> }],
  },
};

/** Capitalised singular, e.g. "Trek". */
export const labelOf = (type) => type.singular.charAt(0).toUpperCase() + type.singular.slice(1);
