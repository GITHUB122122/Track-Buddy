// Content for the Customer Reviews page (/reviews).
//
// REVIEW DATA: the reviews come from the existing `testimonials` in data/site.js, which that file
// marks as sample placeholder content. They are not verified customer reviews. Replace them with
// genuine reviews before this page goes live. No reviews, ratings or dates are invented here.
//
// FUTURE GOOGLE REVIEWS: every review is normalized into one shape (below). To add Google Reviews
// later, fetch them in getReviews(), map each one with a normalizer that returns the same shape
// (source: "google", author, text, rating, date, url), and merge them into the returned list.
// The page and components only ever see this shape, so they need no changes.

import { images, testimonials } from "@/data/site";

/**
 * Review shape:
 * { id, source, author, text, rating (1 to 5 or null), trip (or null), date (ISO string or null),
 *   url (link to the original review or null), isPlaceholder }
 */
const fromTestimonial = (t, index) => ({
  id: `site-${index + 1}`,
  source: "website",
  author: t.name,
  text: t.quote,
  rating: t.rating ?? null,
  trip: t.trip ?? null,
  date: null, // no dates exist in the source data
  url: null,
  isPlaceholder: true,
});

/** All reviews for the page, in one collection. Async so a future API source can be awaited here. */
export async function getReviews() {
  return testimonials.map(fromTestimonial);
}

export const reviewsPage = {
  hero: {
    label: "Voices from the trail",
    heading: "Shared journeys.",
    accent: "Stories worth sharing.",
    description: "Discover the experiences and memories behind every adventure.",
    image: images.tentNight.replace("w=1600", "w=2400"),
    imageAlt: "Travelers gathered around a campfire at a forest campsite at night",
  },
  list: {
    id: "reviews",
    title: { lead: "What our travelers ", highlight: "are saying.", tail: "" },
    emptyState: "Reviews will appear here soon.",
  },
  cta: {
    heading: "Your story",
    accent: "could be next.",
    description: "Find a trail that suits you and begin a journey worth remembering.",
    cta: "Explore Adventures",
    href: "/treks/uttarakhand",
  },
};
