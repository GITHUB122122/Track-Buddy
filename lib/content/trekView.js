import { regionSlug } from "@/lib/content/paths";
import { htmlToText } from "@/lib/content/richText";
import { nextDepartureSummary } from "@/lib/content/departures";

// Maps a stored trek to the card shape used by the regional trekking pages (components/treks/TrekCard.jsx).

const filled = (text) => typeof text === "string" && text.trim() !== "";

/** A trek gets its own page once it has detail content beyond the card. */
export const hasTrekPage = (trek) =>
  !!htmlToText(trek.introduction) || (trek.itinerary ?? []).some((d) => filled(d.title) || filled(d.details)) || (trek.highlights ?? []).some((h) => filled(h.text));

export const trekPath = (trek) => `/treks/${regionSlug(trek.region)}/${trek.slug}`;

export function toTrekCard(trek) {
  const days = Number(trek.duration?.match(/(\d+)\s*day/i)?.[1]) || null;
  const nights = Number(trek.duration?.match(/(\d+)\s*night/i)?.[1]);
  return {
    id: trek.id,
    slug: trek.slug,
    title: trek.name,
    days,
    nights: Number.isFinite(nights) ? nights : null,
    duration: trek.duration ?? "",
    price: trek.price,
    priceIndicative: !!trek.priceIndicative,
    originalPrice: trek.originalPrice ?? null,
    image: trek.cover?.url ?? null,
    imageAlt: trek.cover?.alt || trek.name,
    rating: trek.rating ?? null,
    reviewCount: trek.reviewCount ?? null,
    isPlaceholder: !!trek.sample,
    description: trek.summary || null,
    categories: trek.categories ?? [],
    detailHref: hasTrekPage(trek) ? trekPath(trek) : null,
    nextDeparture: nextDepartureSummary(trek), // admin Departures; null when none takes bookings
  };
}

/** Treks shown on a regional listing: any trek with a usable region. Treks without a price show "Price on request". */
export const isListed = (trek) => !!regionSlug(trek.region);

/**
 * Published, listed treks grouped by region: [{ slug, name, treks }] in alphabetical order.
 * `knownName(slug)` gives the display name of a hand written region config; otherwise the spelling
 * used by the most recently created trek is shown.
 */
export function groupTrekRegions(treks = [], knownName = () => null) {
  const regions = new Map();
  for (const trek of treks.filter(isListed)) {
    const slug = regionSlug(trek.region);
    if (!regions.has(slug)) regions.set(slug, { slug, name: knownName(slug) ?? String(trek.region).replace(/\s+/g, " ").trim(), treks: [] });
    regions.get(slug).treks.push(trek);
  }
  return [...regions.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Where a trek card links: its own page when it has detail content, otherwise its region listing. */
export const trekHref = (trek) => (hasTrekPage(trek) ? trekPath(trek) : isListed(trek) ? `/treks/${regionSlug(trek.region)}` : null);

/** Header Treks menu: regions with published treks, plus the featured trek chosen in the admin. */
export function buildTrekNav(treks = [], knownName) {
  const regions = groupTrekRegions(treks, knownName);
  const featured = treks
    .filter((t) => t.navFeatured === true && trekHref(t) && String(t.name ?? "").trim())
    .sort((a, b) => String(b.updatedAt ?? "").localeCompare(String(a.updatedAt ?? "")))[0];
  const text = (t) => (t.navTagline?.trim() || htmlToText(t.summary ?? "").trim()).replace(/\s+/g, " ").slice(0, 90);
  return {
    columns: [{ title: "By region", links: regions.map((r) => ({ label: r.name, href: `/treks/${r.slug}` })) }],
    feature: featured ? { title: featured.name.trim(), text: text(featured), href: trekHref(featured), image: featured.cover?.url || featured.gallery?.[0]?.url || null } : null,
  };
}
