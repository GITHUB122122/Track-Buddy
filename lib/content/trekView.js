import { regionSlug } from "@/lib/content/paths";
import { htmlToText } from "@/lib/content/richText";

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
    originalPrice: trek.originalPrice ?? null,
    image: trek.cover?.url ?? null,
    imageAlt: trek.cover?.alt || trek.name,
    rating: trek.rating ?? null,
    reviewCount: trek.reviewCount ?? null,
    isPlaceholder: !!trek.sample,
    description: trek.summary || null,
    categories: trek.categories ?? [],
    detailHref: hasTrekPage(trek) ? trekPath(trek) : null,
  };
}
