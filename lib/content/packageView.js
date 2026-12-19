// Tour packages (admin Packages): page paths, listing order and the card shape used by
// components/destinations/PackageCard.jsx. Shared by the public pages and the admin preview.

const filled = (text) => typeof text === "string" && text.trim() !== "";
const priced = (value) => (Number(value) > 0 ? Number(value) : null);

export const packagePath = (pkg) => `/destinations/${pkg.destination}/packages/${pkg.slug}`;
export const packageListPath = (destinationSlug) => `/destinations/${destinationSlug}/packages`;

/** Listing order: the admin Listing order first (lowest first), then price, then name. */
export function sortPackages(packages = []) {
  const rank = (v) => (v !== null && v !== "" && Number.isFinite(Number(v)) ? Number(v) : Infinity);
  return [...packages].sort((a, b) => rank(a.order) - rank(b.order) || rank(priced(a.price)) - rank(priced(b.price)) || String(a.name).localeCompare(String(b.name)));
}

/** A package as a card: same fields as the trek cards, linked to the package page. */
export function toPackageCard(pkg) {
  const days = Number(pkg.duration?.match(/(\d+)\s*day/i)?.[1]) || null;
  const nights = Number(pkg.duration?.match(/(\d+)\s*night/i)?.[1]);
  return {
    id: pkg.slug || pkg.id,
    title: pkg.name,
    summary: pkg.summary,
    days,
    nights: Number.isFinite(nights) ? nights : null,
    price: priced(pkg.price),
    priceIndicative: !!pkg.priceIndicative,
    originalPrice: priced(pkg.originalPrice),
    image: pkg.cover?.url ?? null,
    imageAlt: pkg.cover?.alt || pkg.name,
    rating: null,
    reviewCount: null,
    href: pkg.slug && pkg.destination ? packagePath(pkg) : null,
  };
}

/** Published packages of a destination as cards, in listing order. */
export function destinationPackageCards(destinationSlug, packages = [], { exclude = null } = {}) {
  return sortPackages(packages.filter((p) => p.status === "Published" && p.destination === destinationSlug && filled(p.name) && p.slug !== exclude)).map(toPackageCard);
}

/* Explore Packages (/packages): travel categories, filters and sorting. Pure, so the server page and
   the client explorer share them. */

/** Travel categories an admin can tick on a package, in tab order. */
export const PACKAGE_CATEGORIES = [
  { id: "group-tours", label: "Group Tours" },
  { id: "honeymoon", label: "Honeymoon" },
  { id: "family", label: "Family" },
  { id: "domestic", label: "Domestic" },
  { id: "international", label: "International" },
  { id: "pilgrimage", label: "Pilgrimage" },
];
const CATEGORY_IDS = new Set(PACKAGE_CATEGORIES.map((c) => c.id));

export const PRICE_RANGES = [
  { id: "under-25000", label: "Under ₹25,000", min: 0, max: 25000 },
  { id: "25000-50000", label: "₹25,000 to ₹50,000", min: 25000, max: 50000 },
  { id: "50000-100000", label: "₹50,000 to ₹1,00,000", min: 50000, max: 100000 },
  { id: "over-100000", label: "Above ₹1,00,000", min: 100000, max: Infinity },
];

export const DURATION_RANGES = [
  { id: "short", label: "Up to 4 days", min: 1, max: 4 },
  { id: "medium", label: "5 to 7 days", min: 5, max: 7 },
  { id: "long", label: "8 days or more", min: 8, max: Infinity },
];

export const PACKAGE_SORTS = [
  { id: "recommended", label: "Recommended" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "days-asc", label: "Duration: shortest first" },
  { id: "days-desc", label: "Duration: longest first" },
];

export const DEFAULT_PACKAGE_FILTERS = { category: "all", destination: "all", price: "any", duration: "any", sort: "recommended" };

/** A package card with what the explorer filters on. Unknown category values are dropped. */
export function toExploreItem(pkg, destinationName = "") {
  return {
    ...toPackageCard(pkg),
    destination: pkg.destination,
    destinationName,
    categories: (pkg.categories ?? []).filter((c) => CATEGORY_IDS.has(c)),
  };
}

/** Query string values (or anything else) as valid filters; unknown values fall back to the defaults. */
export function readPackageFilters(params = {}, destinations = []) {
  const pick = (value, allowed, fallback) => (typeof value === "string" && allowed.includes(value) ? value : fallback);
  const d = DEFAULT_PACKAGE_FILTERS;
  return {
    category: pick(params.category, [...CATEGORY_IDS], d.category),
    destination: pick(params.destination, destinations.map((x) => x.slug), d.destination),
    price: pick(params.price, PRICE_RANGES.map((r) => r.id), d.price),
    duration: pick(params.duration, DURATION_RANGES.map((r) => r.id), d.duration),
    sort: pick(params.sort, PACKAGE_SORTS.map((s) => s.id), d.sort),
  };
}

/**
 * Items matching every active filter, sorted. Packages without a price (Price on request) or without a
 * day count are left out only while a price or duration filter is on, and are listed last when sorting by it.
 */
export function filterPackages(items, filters = DEFAULT_PACKAGE_FILTERS, { ignore } = {}) {
  const f = { ...DEFAULT_PACKAGE_FILTERS, ...filters, ...(ignore ? { [ignore]: DEFAULT_PACKAGE_FILTERS[ignore] } : {}) };
  const price = PRICE_RANGES.find((r) => r.id === f.price);
  const duration = DURATION_RANGES.find((r) => r.id === f.duration);
  const matches = items.filter(
    (item) =>
      (f.category === "all" || item.categories.includes(f.category)) &&
      (f.destination === "all" || item.destination === f.destination) &&
      (!price || (item.price != null && item.price >= price.min && item.price < price.max)) &&
      (!duration || (item.days != null && item.days >= duration.min && item.days <= duration.max))
  );
  const by = (key, dir) => (a, b) => (a[key] == null) - (b[key] == null) || dir * ((a[key] ?? 0) - (b[key] ?? 0));
  const sorters = { "price-asc": by("price", 1), "price-desc": by("price", -1), "days-asc": by("days", 1), "days-desc": by("days", -1) };
  return sorters[f.sort] ? [...matches].sort(sorters[f.sort]) : matches;
}

export const hasActivePackageFilters = (filters) =>
  Object.entries(DEFAULT_PACKAGE_FILTERS).some(([key, value]) => key !== "sort" && filters[key] !== value);
