// Page-based content types (treks, destinations, blogs): list columns, filters, editor schema,
// routes and preview template. ContentListPage, ContentEditorPage and the dashboard read this,
// so a new content type only needs an entry here, a schema and its three small route files.

import { blogEditor, departureEditor, destinationEditor, packageEditor, trekEditor, trekRegionEditor } from "@/app/admin/_data/editorSchemas";
import { formatCurrency } from "@/app/admin/_components/format";
import { mergeCategories } from "@/lib/content/trekCategories";
import { DESTINATION_CATEGORIES, destinationCategory } from "@/lib/content/navigation";
import { availabilityOf, finalPrice, seatsLeft } from "@/lib/content/departures";

/** Departure trek dropdown: every saved trek, drafts marked, so batches can be prepared before publishing. */
function withTrekOptions(schema, data) {
  const options = (data?.treks ?? [])
    .filter((t) => t.slug)
    .map((t) => ({ value: t.slug, label: t.status === "Published" ? t.name || t.slug : `${t.name || t.slug} (draft)` }));
  return {
    ...schema,
    sections: schema.sections.map((s) => ({ ...s, fields: s.fields.map((f) => (f.name === "trek" ? { ...f, options } : f)) })),
  };
}

/** Package Destination dropdown: every saved destination, drafts marked, so packages can be prepared early. */
function withDestinationOptions(schema, data) {
  const options = (data?.destinations ?? [])
    .filter((d) => d.slug)
    .map((d) => ({ value: d.slug, label: d.status === "Published" ? d.name || d.slug : `${d.name || d.slug} (draft)` }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return {
    ...schema,
    sections: schema.sections.map((s) => ({ ...s, fields: s.fields.map((f) => (f.name === "destination" ? { ...f, options } : f)) })),
  };
}

const AVAILABILITY_TONES = {
  Available: "bg-[#2F7A55]/10 text-[#2F7A55]",
  "Filling Fast": "bg-[#F2B441]/25 text-[#0F2A24]",
  "Sold Out": "bg-[#0F2A24]/10 text-[#0F2A24]",
  Cancelled: "bg-[#B42318]/10 text-[#B42318]",
};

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
/** List price: the amount, marked when it is an indicative placeholder, or Price on request. */
const priceLabel = (price, indicative) => (formatCurrency(price) ? `${formatCurrency(price)}${indicative ? " (indicative)" : ""}` : "Price on request");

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
      { key: "price", label: "Price", hideBelow: "md", render: (item) => priceLabel(item.price, item.priceIndicative) },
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
  departures: {
    collection: "departures",
    singular: "departure",
    title: "Departures",
    description: "Fixed group batches of each trek with dates, prices, discounts and seats.",
    basePath: "/admin/departures",
    schema: departureEditor,
    prepareSchema: withTrekOptions,
    titleKey: "trekName",
    imageKey: "cover",
    descriptionKey: "note",
    categoryKey: "startDate",
    categoryLabel: "Starts",
    searchKeys: ["trekName", "trek", "startDate", "note"],
    filters: [{ key: "status", label: "All statuses", options: ["Published", "Draft"] }],
    extraColumns: [
      { key: "seats", label: "Seats left", hideBelow: "md", render: (item) => `${seatsLeft(item)} of ${item.capacity ?? 0}` },
      {
        key: "availability",
        label: "Availability",
        render: (item) => {
          const value = availabilityOf(item);
          return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${AVAILABILITY_TONES[value]}`}>{value}</span>;
        },
      },
      { key: "price", label: "Price", hideBelow: "lg", render: (item) => formatCurrency(finalPrice(item)) },
    ],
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
    searchKeys: ["name", "region", "location", "summary", "navCategory"],
    filters: [
      { key: "navCategory", label: "All categories", options: DESTINATION_CATEGORIES },
      { key: "status", label: "All statuses", options: ["Published", "Draft"] },
    ],
    extraColumns: [
      { key: "navCategory", label: "Category", hideBelow: "md", render: (item) => destinationCategory(item.navCategory) },
      { key: "heroPrice", label: "Price", hideBelow: "lg", render: (item) => priceLabel(item.heroPrice, item.priceIndicative) },
      { key: "location", label: "Location", hideBelow: "lg" },
    ],
  },
  packages: {
    collection: "packages",
    singular: "package",
    title: "Packages",
    description: "Tour packages of each destination, listed on the destination page with their own page and enquiry form.",
    basePath: "/admin/packages",
    schema: packageEditor,
    prepareSchema: withDestinationOptions,
    previewType: "package",
    // The preview shows the destination name and the destination's other published packages.
    previewContext: (data) => ({ destinations: data?.destinations ?? [], packages: data?.packages ?? [] }),
    titleKey: "name",
    imageKey: "cover",
    descriptionKey: "summary",
    categoryKey: "destination",
    categoryLabel: "Destination",
    searchKeys: ["name", "destination", "summary", "duration"],
    filters: [
      { key: "destination", label: "All destinations", options: [], includeUsed: true },
      { key: "status", label: "All statuses", options: ["Published", "Draft"] },
    ],
    extraColumns: [
      { key: "duration", label: "Duration", hideBelow: "lg" },
      { key: "price", label: "Price", hideBelow: "md", render: (item) => priceLabel(item.price, item.priceIndicative) },
    ],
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
