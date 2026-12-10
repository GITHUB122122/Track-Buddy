import "server-only";
import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/mongodb";
import { toArticle, sortArticles } from "@/lib/content/blogView";
import { mergeSettings, publicSettings, defaultSettings } from "@/lib/content/settings";
import { toPlain } from "@/lib/content/serialize";
import { buildDestination } from "@/lib/content/destinationView";
import { regionSlug } from "@/lib/content/paths";
import { toTrekCard } from "@/lib/content/trekView";
import Blog from "@/models/Blog";
import Destination from "@/models/Destination";
import Review from "@/models/Review";
import Setting from "@/models/Setting";
import TeamMember from "@/models/TeamMember";
import Trek from "@/models/Trek";

// Published content for the public website. Results are cached and tagged; admin changes expire the
// matching tag (lib/content/revalidate.js), so the next visit reads fresh data from MongoDB.
// Drafts, pending reviews, hidden profiles and enquiries are never returned here.

// Admin changes expire the cache immediately. This short safety net covers writes made outside the
// app (the content migration, edits in MongoDB Atlas), which cannot expire the cache themselves.
const REVALIDATE_SECONDS = 60;

const cached = (key, tags, fn) =>
  unstable_cache(
    async (...args) => {
      await connectToDatabase();
      return fn(...args);
    },
    [key],
    { tags, revalidate: REVALIDATE_SECONDS }
  );

/* Blogs */
export const getPublishedArticles = cached("public:blogs:v1", ["blogs"], async () => {
  const docs = await Blog.find({ status: "Published" }).lean();
  return sortArticles(docs.map((d) => toArticle(toPlain(d))));
});

export async function getPublishedArticle(slug) {
  return (await getPublishedArticles()).find((a) => a.slug === slug) ?? null;
}

export async function getLatestArticles(excludeSlug, limit = 5) {
  return (await getPublishedArticles()).filter((a) => a.slug !== excludeSlug).slice(0, limit);
}

/* Treks: newest first (the migration keeps the original editorial order). */
export const getPublishedTreks = cached("public:treks:v1", ["treks"], async () => {
  const docs = await Trek.find({ status: "Published" }).sort({ createdAt: -1 }).lean();
  return docs.map(toPlain);
});

export async function getTrekCardsForRegion(slug) {
  return (await getPublishedTreks()).filter((t) => regionSlug(t.region) === slug && t.price > 0).map(toTrekCard);
}

export async function getPublishedTrek(region, slug) {
  return (await getPublishedTreks()).find((t) => t.slug === slug && regionSlug(t.region) === region) ?? null;
}

/* Destinations */
export const getPublishedDestinations = cached("public:destinations:v1", ["destinations"], async () => {
  const docs = await Destination.find({ status: "Published" }).sort({ createdAt: -1 }).lean();
  return docs.map(toPlain);
});

/** The page config for DestinationPage, or null when unpublished or unknown. */
export async function getDestinationPage(slug) {
  const doc = (await getPublishedDestinations()).find((d) => d.slug === slug);
  return doc ? buildDestination(doc) : null;
}

/* Reviews: approved only, newest first after the imported order. Same shape as data/reviews.js. */
export const getApprovedReviews = cached("public:reviews:v1", ["reviews"], async () => {
  const docs = await Review.find({ status: "Approved" }).sort({ createdAt: -1 }).lean();
  return docs.map((d) => ({
    id: String(d._id),
    source: "website",
    author: d.author,
    text: d.text,
    rating: d.rating ?? null,
    trip: d.trip || null,
    date: d.date || null,
    url: null,
    isPlaceholder: !!d.sample,
  }));
});

/* Trek leaders: active profiles in the order set in the admin. Same shape as data/support.js team. */
export const getActiveTeam = cached("public:team:v1", ["team"], async () => {
  const docs = await TeamMember.find({ status: "Active" }).sort({ order: 1, createdAt: 1 }).lean();
  return docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    designation: d.designation,
    experience: d.experience || null,
    biography: d.biography,
    image: d.photo?.url ?? null,
    imageAlt: d.photo?.alt || d.name,
    isDemo: !!d.sample,
  }));
});

/* Settings: falls back to the built-in defaults if the database cannot be reached, so the header and
   footer always render. */
const readSettings = cached("public:settings:v1", ["settings"], async () => publicSettings(mergeSettings(await Setting.findOne({ key: "site" }).lean())));

export async function getPublicSettings() {
  try {
    return await readSettings();
  } catch {
    return publicSettings(defaultSettings());
  }
}
