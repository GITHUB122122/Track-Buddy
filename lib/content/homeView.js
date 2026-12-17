import { regionSlug } from "@/lib/content/paths";
import { mergeCategories } from "@/lib/content/trekCategories";
import { destinationTrekCards } from "@/lib/content/destinationView";
import { groupTrekRegions, isListed, toTrekCard, trekHref } from "@/lib/content/trekView";
import { formatDepartureDate, nextDepartureSummary, upcomingDepartures } from "@/lib/content/departures";

/** Upcoming managed departures of published treks for the homepage list, earliest first. */
export function homeDepartures(treks = [], { limit = 6, today } = {}) {
  return treks
    .filter((t) => t.status === "Published")
    .flatMap((t) =>
      upcomingDepartures(t.schedule ?? [], today).map((d) => ({
        id: d.id,
        day: formatDepartureDate(d.startDate, { day: "2-digit" }),
        month: formatDepartureDate(d.startDate, { month: "short" }),
        startDate: d.startDate,
        trip: t.name,
        href: trekHref(t),
        region: String(t.region ?? "").trim(),
        days: t.duration?.trim() || "",
        seats: d.seatsLeft,
        total: d.capacity,
        price: d.finalPrice,
        originalPrice: d.discount > 0 ? d.price : null,
        availability: d.availability,
        bookable: d.bookable,
        enquireHref: `/contact?departure=${d.id}#enquiry`,
      }))
    )
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, limit);
}

// Homepage cards and the hero search built from published MongoDB content (plain objects, so the
// results can be passed to client components).

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthIndex = (name) => MONTHS.findIndex((m) => m.slice(0, 3).toLowerCase() === String(name).slice(0, 3).toLowerCase());

/**
 * Months a trek runs, from its departure dates and its season text ("December to April", "May, June").
 * Null when the trek has neither, meaning dates are shared on request.
 */
export function trekMonths(trek) {
  const months = new Set();
  // Managed departures (admin Departures) that still take bookings, then the simple date list.
  for (const d of upcomingDepartures(trek.schedule ?? []).filter((d) => d.bookable)) months.add(Number(d.startDate.slice(5, 7)) - 1);
  for (const d of trek.departures ?? []) {
    const m = /^\d{4}-(\d{2})-\d{2}$/.exec(d?.date ?? "");
    if (m) months.add(Number(m[1]) - 1);
  }
  const words = String(trek.season ?? "").match(/[A-Za-z]{3,}/g) ?? [];
  const named = words.map(monthIndex);
  for (let i = 0; i < words.length; i++) {
    if (named[i] < 0) continue;
    // "A to B" or "A until B" covers the months in between, wrapping past December.
    const next = named.findIndex((n, j) => j > i && n >= 0);
    const between = words.slice(i + 1, next < 0 ? i + 1 : next).map((w) => w.toLowerCase());
    if (next > 0 && (between.includes("to") || between.includes("till") || between.includes("until"))) {
      for (let m = named[i]; m !== named[next]; m = (m + 1) % 12) months.add(m);
    }
    months.add(named[i]);
  }
  return months.size ? [...months].sort((a, b) => a - b) : null;
}

/** Published, priced treks as homepage cards, newest first. */
export function homeTreks(treks = []) {
  const published = treks.filter((t) => t.status === "Published" && isListed(t));
  const categories = mergeCategories([], published.flatMap((t) => t.categories ?? []));
  const label = (id) => categories.find((c) => c.id === id)?.label;
  return published.map((t) => {
    const card = toTrekCard(t);
    return {
      id: card.slug || card.id,
      title: card.title,
      region: String(t.region).replace(/\s+/g, " ").trim(),
      regionSlug: regionSlug(t.region),
      href: trekHref(t),
      image: card.image,
      imageAlt: card.imageAlt,
      duration: card.duration,
      altitude: t.altitude?.trim() || "",
      difficulty: t.difficulty?.trim() || "",
      price: card.price,
      priceIndicative: card.priceIndicative,
      originalPrice: Number(card.price) > 0 && card.originalPrice > card.price ? card.originalPrice : null,
      rating: card.rating,
      reviewCount: card.reviewCount,
      categories: card.categories,
      tag: label(card.categories[0]) ?? "",
      months: trekMonths(t),
      nextDeparture: nextDepartureSummary(t),
    };
  });
}

/** Hero search and trek tab options: regions and trail categories that have published treks. */
export function homeSearchOptions(treks = []) {
  const published = treks.filter((t) => t.status === "Published");
  const regions = groupTrekRegions(published).map((r) => ({ value: r.slug, label: r.name }));
  const used = [...new Set(published.filter(isListed).flatMap((t) => t.categories ?? []))];
  const styles = mergeCategories([], used).filter((c) => used.includes(c.id)).map((c) => ({ value: c.id, label: c.label }));
  return { regions, styles };
}

/**
 * Treks matching the hero search. `month` is 0 to 11; a trek without dates or a season is kept,
 * since its dates are shared on request.
 */
export function filterHomeTreks(list, { region, month, style } = {}) {
  return list.filter(
    (t) =>
      (!region || t.regionSlug === region) &&
      (!style || t.categories.includes(style)) &&
      (month == null || month === "" || !t.months || t.months.includes(Number(month)))
  );
}

/** Published destinations as homepage cards, with their trek count and lowest trek price. */
export function homeDestinations(destinations = [], treks = []) {
  return destinations
    .filter((d) => d.status === "Published" && d.slug)
    .map((d) => {
      const cards = destinationTrekCards(d, treks);
      const priced = cards.filter((c) => c.price > 0);
      const prices = priced.map((c) => c.price);
      const cheapest = priced.find((c) => c.price === Math.min(...prices));
      return {
        id: d.slug,
        name: d.name,
        href: `/destinations/${d.slug}`,
        image: d.heroImage?.url ?? null,
        imageAlt: d.heroImage?.alt || d.name,
        trips: cards.length,
        from: prices.length ? Math.min(...prices) : null,
        fromIndicative: !!cheapest?.priceIndicative,
      };
    });
}
