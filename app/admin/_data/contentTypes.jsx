// Page-based content types (treks, destinations, blogs): list columns, filters, editor schema,
// routes and preview template. ContentListPage, ContentEditorPage and the dashboard read this,
// so a new content type only needs an entry here, a schema and its three small route files.

import { blogEditor, destinationEditor, trekEditor } from "@/app/admin/_data/editorSchemas";
import { formatCurrency } from "@/app/admin/_components/format";

const regionOptions = trekEditor.sections.flatMap((s) => s.fields).find((f) => f.name === "region").options;
const blogCategoryOptions = blogEditor.sections.flatMap((s) => s.fields).find((f) => f.name === "category").options;

export const contentTypes = {
  treks: {
    collection: "treks",
    singular: "trek",
    title: "Treks",
    description: "Trek listings shown on the regional trekking pages.",
    basePath: "/admin/treks",
    schema: trekEditor,
    previewType: "trek",
    titleKey: "name",
    imageKey: "cover",
    descriptionKey: "summary",
    categoryKey: "region",
    categoryLabel: "Region",
    searchKeys: ["name", "region", "summary", "location"],
    filters: [
      { key: "region", label: "All regions", options: regionOptions },
      { key: "status", label: "All statuses", options: ["Published", "Draft"] },
    ],
    extraColumns: [
      { key: "duration", label: "Duration", hideBelow: "lg" },
      { key: "price", label: "Price", hideBelow: "md", render: (item) => formatCurrency(item.price) },
    ],
  },
  destinations: {
    collection: "destinations",
    singular: "destination",
    title: "Destinations",
    description: "Destination pages with hero, quick facts, seasons and FAQs.",
    basePath: "/admin/destinations",
    schema: destinationEditor,
    previewType: "destination",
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
