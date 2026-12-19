import { getPublishedArticles, getPublishedDestinations, getPublishedPackages, getPublishedTreks, getSitePage } from "@/lib/content/public";
import { packageListPath, packagePath } from "@/lib/content/packageView";
import { groupTrekRegions, hasTrekPage, trekPath } from "@/lib/content/trekView";
import { regionSlug } from "@/lib/content/paths";
import { siteUrl } from "@/lib/siteUrl";

// /sitemap.xml: published public pages only. Drafts, admin pages, APIs and policies awaiting
// approval (noindex) are left out. Built per request, so publishing or unpublishing shows at once.

export const dynamic = "force-dynamic";

const STATIC_PAGES = ["/", "/about", "/contact", "/faq", "/blog", "/reviews", "/trek-leaders", "/gift-cards", "/partner-with-us"];
const POLICIES = ["cancellation-policy", "refund-policy", "terms-and-conditions", "privacy-policy"];

const dateOf = (...values) => {
  const v = values.find((x) => x && !Number.isNaN(Date.parse(x)));
  return v ? new Date(v) : undefined;
};

const listedPackages = (packages, destinations) => {
  const live = new Set(destinations.filter((d) => d.slug).map((d) => d.slug));
  return packages.filter((p) => p.slug && live.has(p.destination));
};

export default async function sitemap() {
  const base = await siteUrl();
  const [treks, destinations, packages, articles, policies] = await Promise.all([
    getPublishedTreks().catch(() => []),
    getPublishedDestinations().catch(() => []),
    getPublishedPackages().catch(() => []),
    getPublishedArticles().catch(() => []),
    Promise.all(POLICIES.map(async (slug) => ({ slug, approved: (await getSitePage(slug)).content.status === "approved" }))),
  ]);
  const entry = (path, lastModified) => ({ url: `${base}${path === "/" ? "" : path}`, ...(lastModified ? { lastModified } : {}) });

  return [
    ...STATIC_PAGES.map((path) => entry(path)),
    ...policies.filter((p) => p.approved).map((p) => entry(`/${p.slug}`)),
    ...groupTrekRegions(treks).map((r) => entry(`/treks/${r.slug}`)),
    ...treks.filter((t) => t.slug && regionSlug(t.region) && hasTrekPage(t)).map((t) => entry(trekPath(t), dateOf(t.updatedAt))),
    ...destinations.filter((d) => d.slug && d.name?.trim()).map((d) => entry(`/destinations/${d.slug}`, dateOf(d.updatedAt))),
    // Tour packages of published destinations, and each such destination's package list page.
    ...(listedPackages(packages, destinations).length ? [entry("/packages")] : []),
    ...[...new Set(listedPackages(packages, destinations).map((p) => p.destination))].map((slug) => entry(packageListPath(slug))),
    ...listedPackages(packages, destinations).map((p) => entry(packagePath(p), dateOf(p.updatedAt))),
    ...articles.filter((a) => a.slug).map((a) => entry(`/blog/${a.slug}`, dateOf(a.publicationDate, a.createdAt))),
  ];
}
