// Imports the existing static website content (data/*.js) into MongoDB, so the admin can manage it.
//
//   npm run migrate-content            import
//   npm run migrate-content -- --dry-run   show what would be imported, change nothing
//
// Safe to run more than once: every item has an import key and is recorded in the
// "content_imports" collection. Items imported before are never touched again, so later admin edits
// are kept and items deleted in the admin are not brought back. Items whose slug is already used by
// admin content are skipped. The static data files are only read, never changed or deleted.
// Placeholder content keeps its "sample" label in the admin. Demo enquiries are not imported.

import mongoose from "mongoose";
import { articles } from "@/data/blog";
import { getAllTrekRegions } from "@/data/treks";
import { getAllDestinations } from "@/data/destinations";
import { images, testimonials } from "@/data/site";
import { trekLeaders } from "@/data/support";
import { formatDuration } from "@/utils/formatters";
import { sanitizeRichText } from "@/lib/content/richText";
import { defaultSettings } from "@/lib/content/settings";
import Blog from "../models/Blog.js";
import Trek from "../models/Trek.js";
import Destination from "../models/Destination.js";
import Review from "../models/Review.js";
import TeamMember from "../models/TeamMember.js";
import Media from "../models/Media.js";
import Setting from "../models/Setting.js";

const DRY_RUN = process.argv.includes("--dry-run");
const DB_NAME = process.env.MONGODB_DB || "tripophile";
const started = Date.now();
let seq = 0;
const imageOf = (url, alt = "", name = "Website photo") => (url ? { id: `import-${++seq}`, url, alt: alt ?? "", name } : null);
const escape = (text = "") => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Earlier items get later timestamps, so "newest first" lists keep the original editorial order.
const stamp = (index) => new Date(started - index * 60_000);

/* Blogs: the structured article text becomes the editor's rich text format. */
const articleHtml = (a) =>
  [
    ...a.intro.map((p) => `<p>${escape(p)}</p>`),
    ...a.articleSections.flatMap((s) => [
      `<h2>${escape(s.heading)}</h2>`,
      ...s.paragraphs.map((p) => `<p>${escape(p)}</p>`),
      s.image ? `<img src="${escape(s.image)}" alt="${escape(s.imageAlt ?? "")}">` : "",
    ]),
  ].join("");

const blogs = articles.map((a) => ({
  key: `blog:${a.slug}`,
  doc: {
    title: a.title,
    headingAccent: a.headingAccent ?? "",
    slug: a.slug,
    excerpt: a.excerpt,
    category: a.category,
    author: "",
    publicationDate: a.publicationDate ?? "",
    cover: imageOf(a.coverImage, a.imageAlt),
    content: sanitizeRichText(articleHtml(a)),
    status: "Published",
  },
}));

/* Treks: card data from the regional trekking pages. */
const treks = getAllTrekRegions().flatMap((region) =>
  region.treks.map((t, i) => ({
    key: `trek:${region.slug}:${t.id}`,
    doc: {
      name: t.title,
      slug: t.slug,
      region: region.name,
      price: t.price ?? null,
      originalPrice: t.originalPrice ?? null,
      duration: t.days ? formatDuration(t.days, t.nights) : "",
      summary: t.description ?? "",
      cover: imageOf(t.image, t.imageAlt),
      categories: t.categories ?? [],
      rating: t.rating ?? null,
      reviewCount: t.reviewCount ?? null,
      order: i,
      status: "Published",
      sample: t.isPlaceholder ? "Sample price" : null,
    },
  }))
);

/* Destinations: editor fields plus the full original page structure in `layout`. */
const destinations = getAllDestinations().map((d) => {
  const slide = d.hero?.slides?.[0] ?? {};
  const section = (type) => d.sections.find((s) => s.type === type);
  const facts = section("quick-facts");
  const rowId = (item) => item.id ?? `import-${++seq}`;
  return {
    key: `destination:${d.slug}`,
    doc: {
      name: d.name,
      slug: d.slug,
      region: facts?.items.find((f) => f.label === "Landscape")?.value ?? "",
      location: facts?.items.find((f) => f.label === "Region")?.value ?? "",
      heroImage: imageOf(slide.image, slide.imageAlt),
      heroHeading: slide.heading ?? "",
      heroAccent: slide.accent ?? "",
      heroSubtitle: slide.description ?? "",
      heroPrice: slide.price ?? null,
      heroOriginalPrice: slide.originalPrice ?? null,
      heroCta: slide.cta ?? "",
      summary: d.seo?.description ?? "",
      quickFacts: (facts?.items ?? []).map((f) => ({ _id: rowId(f), icon: f.icon, label: f.label, value: f.value })),
      seasons: (section("seasons")?.items ?? []).map((s) => ({ _id: rowId(s), name: s.name, months: s.months, text: s.text, image: imageOf(s.image, s.imageAlt) })),
      experiences: (section("experience-grid")?.items ?? []).map((e) => ({ _id: rowId(e), title: e.title, text: e.text, image: imageOf(e.image, e.imageAlt) })),
      faqs: (section("faq")?.items ?? []).map((f) => ({ _id: rowId(f), question: f.question, answer: f.answer })),
      layout: JSON.parse(JSON.stringify({ hero: d.hero, sections: d.sections, settings: d.settings ?? {} })),
      seo: d.seo ?? null,
      status: "Published",
      sample: slide.isPlaceholder ? "Sample prices" : null,
    },
  };
});

/* Reviews: the website testimonials (marked as sample content in data/site.js). */
const reviews = testimonials.map((t, i) => ({
  key: `review:site-${i + 1}`,
  doc: { author: t.name, trip: t.trip ?? "", rating: t.rating ?? null, text: t.quote, date: "", status: "Approved", order: i, sample: "Sample review" },
}));

/* Trek leaders: the demonstration profiles in data/support.js. */
const team = trekLeaders.team.map((m, i) => ({
  key: `team:${m.id}`,
  doc: {
    name: m.name,
    designation: m.designation ?? "",
    experience: m.experience ?? "",
    biography: m.biography ?? "",
    photo: imageOf(m.image, m.name, m.name),
    status: "Active",
    order: i + 1,
    sample: m.isDemo ? "Demo profile" : null,
  },
}));

/* Media library: the shared photo library in data/site.js (referenced by URL, nothing is copied). */
const humanize = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const media = Object.entries(images).map(([key, url]) => ({
  key: `media:${key}`,
  doc: { name: humanize(key), alt: "", url, source: "Website photo library", status: "In use" },
}));

const groups = [
  ["Blogs", Blog, blogs],
  ["Treks", Trek, treks],
  ["Destinations", Destination, destinations],
  ["Reviews", Review, reviews],
  ["Trek leaders", TeamMember, team],
  ["Media", Media, media],
];

async function importOnce(Model, imports, { key, doc }, index) {
  if (await imports.findOne({ _id: key })) return "already imported";
  const instance = new Model({ ...doc, importKey: key });
  await instance.validate();
  if (DRY_RUN) return "would import";
  const record = instance.toObject();
  record.createdAt = record.updatedAt = stamp(index);
  try {
    const result = await Model.collection.updateOne({ importKey: key }, { $setOnInsert: record }, { upsert: true });
    await imports.insertOne({ _id: key, importedAt: new Date(), itemId: record._id });
    return result.upsertedCount ? "imported" : "already present";
  } catch (error) {
    if (error?.code === 11000) return "skipped, slug already used";
    throw error;
  }
}

async function main() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: npm run migrate-content");
  await mongoose.connect(process.env.MONGODB_URI, { dbName: DB_NAME, serverSelectionTimeoutMS: 10000 });
  console.log(`${DRY_RUN ? "Dry run: " : ""}importing static website content into the "${DB_NAME}" database\n`);
  await Promise.all([Blog, Trek, Destination, Review, TeamMember, Media, Setting].map((m) => m.init())); // unique indexes first
  const imports = mongoose.connection.collection("content_imports");

  for (const [label, Model, items] of groups) {
    const counts = {};
    for (const [index, item] of items.entries()) {
      const outcome = await importOnce(Model, imports, item, index);
      counts[outcome] = (counts[outcome] ?? 0) + 1;
    }
    console.log(`${label.padEnd(14)} ${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ") || "nothing to import"}`);
  }

  const settingsExists = await Setting.exists({ key: "site" });
  if (!settingsExists && !DRY_RUN) await Setting.create({ key: "site", ...defaultSettings() });
  console.log(`${"Settings".padEnd(14)} ${settingsExists ? "already present" : DRY_RUN ? "would create defaults" : "created from site defaults"}`);
  console.log(
    DRY_RUN
      ? "\nDry run only: nothing was written to MongoDB. Run `npm run migrate-content` to import."
      : "\nDone. Static data files were not changed. The website shows the imported content within a minute."
  );
}

main()
  .catch((error) => {
    console.error(`\nMigration failed: ${error.name?.startsWith("Mongo") ? error.name : error.message}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect().catch(() => {}));
