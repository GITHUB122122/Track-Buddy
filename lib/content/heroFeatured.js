import "server-only";
import { getPublishedDestinations, getPublishedTreks } from "@/lib/content/public";
import { isListed, trekHref } from "@/lib/content/trekView";
import { regionSlug } from "@/lib/content/paths";
import { htmlToText } from "@/lib/content/richText";
import { nextOpenDeparture, upcomingDepartures } from "@/lib/content/departures";

// Slides for the homepage hero carousel, built from the published treks and destinations in MongoDB
// (the same cached queries as the rest of the public site, so admin edits, new publications and
// unpublishing show up without a redeploy). Only values that exist in the content are passed on:
// no seats, rating or departure date is ever invented.

const MAX_TREKS = 5;
const MAX_DESTINATIONS = 3;
const TIME_ZONE = "Asia/Kolkata";

const text = (value) => (typeof value === "string" ? value.trim() : "");

// next/image only accepts hosts allowed in next.config.mjs; anything else falls back to the
// carousel's local placeholder instead of breaking the page.
const ALLOWED_IMAGE = /^(\/(?!\/)|https:\/\/images\.unsplash\.com\/)/;
const imageOf = (...candidates) => {
  const image = candidates.find((c) => c && typeof c.url === "string" && ALLOWED_IMAGE.test(c.url));
  return image ? { src: image.url, alt: text(image.alt) } : { src: null, alt: "" };
};

const todayIso = () => new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(new Date());
const shortDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Earliest departure on or after today with a real date, or null. */
function nextDeparture(departures = []) {
  const today = todayIso();
  const upcoming = departures
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(text(d?.date)) && !Number.isNaN(Date.parse(d.date)) && d.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  return upcoming[0] ? { date: shortDate(upcoming[0].date), note: text(upcoming[0].note).slice(0, 32) } : null;
}

function trekSlide(trek) {
  const href = trekHref(trek);
  if (!href || !text(trek.name)) return null;
  // Admin Departures first (the next batch that takes bookings, with its real availability).
  const managed = nextOpenDeparture(trek.schedule ?? [], todayIso());
  const departure = managed
    ? { date: shortDate(managed.startDate), note: managed.availability === "Filling Fast" ? "Filling fast" : managed.note.slice(0, 32) }
    : upcomingDepartures(trek.schedule ?? [], todayIso()).length
      ? null // upcoming batches exist but are sold out or cancelled
      : nextDeparture(trek.departures);
  const image = imageOf(trek.cover, ...(trek.gallery ?? []));
  return {
    id: `trek-${trek.id ?? trek.slug}`,
    kind: "trek",
    href,
    title: text(trek.name),
    image: image.src,
    imageAlt: image.alt || text(trek.name),
    eyebrow: departure ? `Next departure · ${departure.date}` : "Featured trek",
    badge: departure?.note || null,
    meta: [text(trek.duration), text(trek.altitude)].filter(Boolean),
    // Imported sample treks carry placeholder ratings, so only real ratings are shown.
    rating: !trek.sample && Number(trek.rating) > 0 ? Number(trek.rating).toFixed(1) : null,
  };
}

function destinationSlide(destination, treks) {
  if (!text(destination.name) || !text(destination.slug)) return null;
  const image = imageOf(destination.heroImage, ...(destination.gallery ?? []));
  const region = regionSlug(destination.region || destination.name);
  // Same rule as the region page listing (getTrekCardsForRegion), so the number matches what visitors see.
  const trekCount = treks.filter((t) => isListed(t) && regionSlug(t.region) === region).length;
  const place = [destination.location, destination.region].map(text).find(Boolean);
  return {
    id: `destination-${destination.id ?? destination.slug}`,
    kind: "destination",
    href: `/destinations/${destination.slug}`,
    title: text(destination.name),
    image: image.src,
    imageAlt: image.alt || text(destination.name),
    eyebrow: "Destination",
    badge: null,
    meta: [place && place !== text(destination.name) ? place : "", trekCount ? `${trekCount} ${trekCount === 1 ? "trek" : "treks"}` : ""].filter(Boolean),
    summary: htmlToText(destination.heroSubtitle || destination.summary || "").slice(0, 140) || null,
    rating: null,
  };
}

/**
 * `items`: slides chosen on the admin Homepage page, in order ({ slug: "trek:<slug>" | "destination:<slug>" }).
 * Without a choice: treks first (newest published first), destinations interleaved. Unpublished or
 * deleted choices are skipped. Empty list when nothing is published.
 */
export async function getHeroFeatured(items = []) {
  const [treks, destinations] = await Promise.all([getPublishedTreks(), getPublishedDestinations()]);
  const chosen = (items ?? []).map((r) => String(r?.slug ?? "")).filter(Boolean);
  if (chosen.length) {
    return chosen
      .map((key) => {
        const [kind, slug] = key.split(":");
        const trek = kind === "trek" && treks.find((t) => t.slug === slug);
        if (trek) return trekSlide(trek);
        const destination = kind === "destination" && destinations.find((d) => d.slug === slug);
        return destination ? destinationSlide(destination, treks) : null;
      })
      .filter(Boolean);
  }
  const trekSlides = treks.map(trekSlide).filter(Boolean).slice(0, MAX_TREKS);
  const destinationSlides = destinations.map((d) => destinationSlide(d, treks)).filter(Boolean).slice(0, MAX_DESTINATIONS);
  const slides = [];
  for (let i = 0; i < Math.max(trekSlides.length, destinationSlides.length); i++) {
    if (trekSlides[i]) slides.push(trekSlides[i]);
    if (i % 2 === 1 && destinationSlides[(i - 1) / 2]) slides.push(destinationSlides[(i - 1) / 2]);
  }
  // Destinations not yet placed (when there are few treks) go at the end.
  for (const d of destinationSlides) if (!slides.includes(d)) slides.push(d);
  return slides;
}
