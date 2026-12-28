import "server-only";
import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/mongodb";
import { toArticle, sortArticles } from "@/lib/content/blogView";
import { mergeSettings, publicSettings, defaultSettings } from "@/lib/content/settings";
import { toPlain } from "@/lib/content/serialize";
import { buildDestination, destinationTrekCards } from "@/lib/content/destinationView";
import { regionSlug } from "@/lib/content/paths";
import { buildTrekNav, groupTrekRegions, hasTrekPage, isListed, toTrekCard } from "@/lib/content/trekView";
import { getTrekRegion } from "@/data/treks";
import { buildRegionPage } from "@/data/treks/template";
import { buildDestinationNav } from "@/lib/content/navigation";
import Blog from "@/models/Blog";
import Destination from "@/models/Destination";
import Review from "@/models/Review";
import Setting from "@/models/Setting";
import TeamMember from "@/models/TeamMember";
import Trek from "@/models/Trek";
import TrekRegion from "@/models/TrekRegion";
import HomePage from "@/models/HomePage";
import Departure from "@/models/Departure";
import TourPackage from "@/models/TourPackage";
import { destinationPackageCards, sortPackages, toExploreItem } from "@/lib/content/packageView";
import SitePage from "@/models/SitePage";
import { sitePageContent } from "@/lib/content/sitePages";
import { departureLabel, departureView, upcomingDepartures } from "@/lib/content/departures";
import { mergeHomepage } from "@/lib/content/homepage";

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

/* Homepage settings (admin Homepage page), merged over the current homepage content. */
export const getHomepageSettings = cached("public:homepage:v1", ["homepage"], async () => {
  const doc = await HomePage.findOne({ key: "home" }).lean();
  return mergeHomepage(doc?.values);
});

/* Pages & Policies (admin), merged over the current page content. */
const getSitePageValues = cached("public:site-pages:v1", ["pages"], async () => {
  const docs = await SitePage.find().lean();
  return Object.fromEntries(docs.map((d) => [d.key, d.values]));
});

/** { content, seo } for a page; the built in content when nothing is saved or MongoDB is unavailable. */
export async function getSitePage(key) {
  const stored = await getSitePageValues().catch(() => ({}));
  return sitePageContent(key, stored[key]);
}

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

/*
 * Treks: newest first (the migration keeps the original editorial order). Each trek carries
 * `schedule`: its published departures (admin Departures) with seats and availability calculated
 * from the saved capacity and bookings. Departures share the "treks" cache tag.
 */
export const getPublishedTreks = cached("public:treks:v2", ["treks"], async () => {
  const [docs, departures] = await Promise.all([
    Trek.find({ status: "Published" }).sort({ createdAt: -1 }).lean(),
    Departure.find({ status: "Published" }).sort({ startDate: 1 }).lean(),
  ]);
  const byTrek = Map.groupBy(departures.map((d) => departureView(toPlain(d))), (d) => d.trek);
  return docs.map((d) => {
    const trek = toPlain(d);
    return { ...trek, schedule: byTrek.get(trek.slug) ?? [] };
  });
});

/** A published, upcoming departure of a published trek that still takes enquiries, or null. */
export async function getOpenDeparture(id) {
  for (const trek of await getPublishedTreks()) {
    const departure = upcomingDepartures(trek.schedule).find((d) => d.id === id);
    if (departure) return departure.bookable ? { ...departure, trekName: trek.name, label: departureLabel(trek.name, departure.startDate) } : null;
  }
  return null;
}

export async function getTrekCardsForRegion(slug) {
  return (await getPublishedTreks()).filter((t) => isListed(t) && regionSlug(t.region) === slug).map(toTrekCard);
}

/** Published Trek Regions records (page content per region). Shares the "treks" tag. */
export const getPublishedTrekRegions = cached("public:trek-regions:v1", ["treks"], async () => {
  const docs = await TrekRegion.find({ status: "Published" }).sort({ updatedAt: -1 }).lean();
  return docs.map(toPlain);
});

/** Page content for a region: its published admin record, else built in content, else none. */
async function trekRegionContent(slug) {
  const records = await getPublishedTrekRegions().catch(() => []);
  return records.find((r) => r.slug === slug) ?? getTrekRegion(slug);
}

async function regionNames() {
  const records = await getPublishedTrekRegions().catch(() => []);
  return (slug) => records.find((r) => r.slug === slug)?.name ?? getTrekRegion(slug)?.name ?? null;
}

/**
 * The regional listing page, built by the shared template for every region, or null when the region
 * has no published treks (unknown regions, or regions whose treks are all drafts or deleted).
 */
export async function getTrekRegionPage(slug) {
  const treks = await getTrekCardsForRegion(slug);
  if (!treks.length) return null;
  const region = groupTrekRegions(await getPublishedTreks(), await regionNames()).find((r) => r.slug === slug);
  return region ? buildRegionPage({ slug, name: region.name, treks, content: await trekRegionContent(slug) }) : null;
}

/** Header Treks menu (regions with published treks and the featured trek). Shares the "treks" tag. */
export async function getTrekNav() {
  return buildTrekNav(await getPublishedTreks(), await regionNames());
}

export async function getPublishedTrek(region, slug) {
  return (await getPublishedTreks()).find((t) => t.slug === slug && regionSlug(t.region) === region) ?? null;
}

/* Destinations */
export const getPublishedDestinations = cached("public:destinations:v1", ["destinations"], async () => {
  const docs = await Destination.find({ status: "Published" }).sort({ createdAt: -1 }).lean();
  return docs.map(toPlain);
});

/**
 * The header Destinations menu: published destinations grouped by their menu category (alphabetical),
 * plus the featured card chosen in the admin (most recently updated when several are featured).
 * Shares the "destinations" cache tag, so publishing, editing or removing one refreshes the menu.
 */
export async function getDestinationNav() {
  return buildDestinationNav(await getPublishedDestinations());
}

/** The page config for DestinationPage, or null when unpublished or unknown. */
export async function getDestinationPage(slug) {
  const doc = (await getPublishedDestinations()).find((d) => d.slug === slug);
  if (!doc) return null;
  // Trek carousel: the region's published treks (the "treks" cache tag keeps it current).
  // Package listing: the destination's published tour packages ("packages" cache tag).
  const packages = await getPublishedPackages().catch(() => []);
  return buildDestination(doc, { trekCards: destinationTrekCards(doc, await getPublishedTreks()), packageCards: destinationPackageCards(slug, packages) });
}

/* Tour packages (admin Packages): listed on their destination page and shown on their own page. */
export const getPublishedPackages = cached("public:packages:v1", ["packages"], async () => {
  const docs = await TourPackage.find({ status: "Published" }).sort({ createdAt: 1 }).lean();
  return docs.map(toPlain);
});

const destinationSummary = (doc) => ({ name: doc.name, slug: doc.slug, location: doc.location, heroImage: doc.heroImage ?? null });

/** A published destination and its published packages as cards, or null when the destination is not published. */
export async function getPackageListing(destinationSlug) {
  const doc = (await getPublishedDestinations()).find((d) => d.slug === destinationSlug);
  if (!doc) return null;
  return { destination: destinationSummary(doc), packages: destinationPackageCards(destinationSlug, await getPublishedPackages()) };
}

/**
 * Explore Packages (/packages): every published package of a published destination, in listing order,
 * and the destinations that have packages (alphabetical), for the destination filter.
 */
export async function getExplorePackages() {
  const [destinations, packages] = await Promise.all([getPublishedDestinations(), getPublishedPackages()]);
  const names = new Map(destinations.filter((d) => d.slug).map((d) => [d.slug, d.name?.trim() || d.slug]));
  const listed = sortPackages(packages.filter((p) => names.has(p.destination) && p.name?.trim() && p.slug));
  const used = [...new Set(listed.map((p) => p.destination))].map((slug) => ({ slug, name: names.get(slug) })).sort((a, b) => a.name.localeCompare(b.name));
  return { items: listed.map((p) => toExploreItem(p, names.get(p.destination))), destinations: used };
}

/** A published package of a published destination, with the destination's other packages, or null. */
export async function getPackagePage(destinationSlug, slug) {
  const doc = (await getPublishedDestinations()).find((d) => d.slug === destinationSlug);
  if (!doc) return null;
  const packages = await getPublishedPackages();
  const pkg = packages.find((p) => p.slug === slug && p.destination === destinationSlug);
  if (!pkg) return null;
  return { pkg, destination: destinationSummary(doc), others: destinationPackageCards(destinationSlug, packages, { exclude: slug }) };
}

/** A package that takes enquiries (published, with a published destination), or null. */
export async function getOpenPackage(slug) {
  const pkg = (await getPublishedPackages()).find((p) => p.slug === slug);
  if (!pkg) return null;
  const destination = (await getPublishedDestinations()).find((d) => d.slug === pkg.destination);
  return destination ? { id: pkg.slug, label: pkg.name, destinationName: destination.name } : null;
}

/** A published trek with its own page, for a trek page enquiry; null when unpublished or unknown. */
export async function getOpenTrek(slug) {
  const trek = (await getPublishedTreks()).find((t) => t.slug === slug && hasTrekPage(t));
  return trek ? { id: trek.slug, label: trek.name, region: trek.region ?? "" } : null;
}

/** A published destination, for a destination page enquiry; null when unpublished or unknown. */
export async function getOpenDestination(slug) {
  const destination = (await getPublishedDestinations()).find((d) => d.slug === slug);
  return destination ? { id: destination.slug, label: destination.name } : null;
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
