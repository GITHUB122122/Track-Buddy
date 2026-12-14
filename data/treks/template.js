// The one regional trekking page template (/treks/<slug>), used for every region.
// Sections, order and components are those of the original Uttarakhand page. Region text, images,
// quick facts, categories, trail cards and FAQs come from the region's content (a published Trek
// Regions record, or built in content in data/treks); anything not provided is derived from the
// region's own published treks, never from another region. Optional sections are left out when they
// have no content or the admin hides them.

import { categoryId, mergeCategories } from "@/lib/content/trekCategories";

export const FALLBACK_HERO_IMAGE = "/images/shared/fallback.svg";
const FACT_ICONS = ["MapPin", "Mountain", "CalendarDays", "Compass"];
const MAX_AUTO_CARDS = 4;

/** Brand level questions that apply to every region. */
export const GENERAL_FAQS = [
  {
    question: "How do I choose a suitable trek?",
    answer:
      "Start with the time of year you plan to travel, the number of days you have and your own trekking experience and fitness. Review the duration, altitude and terrain of each itinerary, and speak with a qualified travel organizer if you are unsure.",
  },
  {
    question: "Are there trekking options for beginners?",
    answer:
      "Some shorter trails are chosen by people who are new to trekking, but suitability depends on your fitness, health and the conditions on the day. Ask about the requirements of a specific trek before you decide.",
  },
  {
    question: "How do I confirm the requirements of a trek?",
    answer:
      "Ask the travel organizer for the details of the itinerary: daily walking time, altitude, terrain, group size, recommended gear and any fitness or medical considerations. Make sure you are comfortable with the answers before you commit.",
  },
  {
    question: "What happens if weather conditions affect a trip?",
    answer:
      "Mountain weather can change quickly and may affect routes, schedules and safety. Confirm the itinerary change, cancellation and refund policies that apply to your trip before you make a reservation.",
  },
  {
    question: "Can I enquire about a private group experience?",
    answer:
      "Yes, you are welcome to ask. Contact the Tripophile team to discuss whether a private group experience is possible for your chosen trek and dates.",
  },
];

const FEATURES = {
  type: "features",
  id: "experience",
  eyebrow: "The Tripophile Experience",
  title: { lead: "More than ", highlight: "just a trek.", tail: "" },
  description: "Meaningful mountain experiences begin with thoughtful planning, respect for nature and genuine connections.",
  features: [
    { icon: "Compass", title: "Local Expertise", text: "Appreciate regional knowledge and local mountain culture." },
    { icon: "Users", title: "Small Group Experiences", text: "Discover the value of personal connections and shared journeys." },
    { icon: "ShieldCheck", title: "Thoughtful Preparation", text: "Consider weather, experience and individual requirements before choosing an adventure." },
    { icon: "Leaf", title: "Responsible Travel", text: "Explore with respect for natural landscapes and local communities." },
  ],
};

const CTA = {
  type: "cta",
  id: "closing-cta",
  heading: "Your next adventure",
  accent: "begins here.",
  description: "Have a destination in mind? Get in touch with Tripophile to discuss the experiences that interest you.",
  cta: "Get in Touch",
  href: "/contact",
};

const text = (value) => (typeof value === "string" ? value.trim() : "");
const filledRows = (rows, ...keys) => (Array.isArray(rows) ? rows.filter((row) => keys.every((k) => text(row?.[k]))) : []);
const count = (n) => `${n} ${n === 1 ? "trek" : "treks"}`;

function quickFacts(name, content, treks) {
  const rows = filledRows(content.quickFacts, "label", "value");
  let items;
  if (rows.length) {
    items = rows.map((row, i) => ({ icon: text(row.icon) || FACT_ICONS[i % FACT_ICONS.length], label: text(row.label), value: text(row.value) }));
  } else {
    const days = treks.map((t) => t.days).filter(Boolean);
    const min = Math.min(...days);
    const max = Math.max(...days);
    items = [
      { icon: "MapPin", label: "Region", value: name },
      { icon: "Mountain", label: "Trails", value: count(treks.length) },
      days.length ? { icon: "CalendarDays", label: "Duration", value: min === max ? `${min} days` : `${min} to ${max} days` } : null,
    ].filter(Boolean);
  }
  return { type: "quick-facts", id: "quick-facts", label: `${name} trekking quick facts`, items };
}

/** Categories offered as filters: the region's own list first, limited to those its treks use. */
function explorerCategories(content, treks) {
  const used = new Set(treks.flatMap((t) => t.categories ?? []));
  const labels = (content.categories ?? []).map((c) => (typeof c === "string" ? c : c?.label));
  return mergeCategories(labels, [...used]).filter((c) => used.has(c.id));
}

function trailCards(content, categories, treks) {
  const known = new Map(categories.map((c) => [c.id, c]));
  const inCategory = (id) => treks.filter((t) => t.categories?.includes(id));
  const usedImages = new Set();
  // A photo of a trek in the category, preferring one no earlier card shows.
  const coverOf = (id) => {
    const withImage = inCategory(id).filter((t) => t.image);
    const cover = withImage.find((t) => !usedImages.has(t.image)) ?? withImage[0];
    if (cover) usedImages.add(cover.image);
    return cover;
  };
  const seen = new Set();
  const card = (id, row = {}) => {
    const cover = text(row.image?.url) ? null : coverOf(id);
    const title = text(row.title) || known.get(id).label;
    let key = categoryId(title) || id;
    while (seen.has(key)) key += "-more";
    seen.add(key);
    return {
      id: key,
      category: id,
      title,
      text: text(row.text) || count(inCategory(id).length),
      image: text(row.image?.url) || cover?.image || FALLBACK_HERO_IMAGE,
      imageAlt: text(row.image?.alt) || cover?.imageAlt || "",
    };
  };

  const rows = (content.trailCards ?? []).filter((row) => known.has(categoryId(row?.category)));
  if (rows.length) return rows.map((row) => card(categoryId(row.category), row));
  // No cards in the admin: one card per category the region's treks use, with a photo of one of them.
  return categories.slice(0, MAX_AUTO_CARDS).map((c) => card(c.id));
}

/**
 * @param {{ slug: string, name: string, treks: object[], content?: object }} region
 *   `treks` are the region's published toTrekCard() cards; `content` is its Trek Regions content.
 */
export function buildRegionPage({ slug, name, treks, content = {} }) {
  content ??= {};
  const cover = treks.find((t) => t.image);
  const categories = explorerCategories(content, treks);
  const cards = content.hideTrailCards ? [] : trailCards(content, categories, treks);
  const faqRows = filledRows(content.faqs, "question", "answer");
  const faqs = content.hideFaq ? [] : faqRows.length ? faqRows.map((f) => ({ question: text(f.question), answer: text(f.answer) })) : GENERAL_FAQS;

  return {
    slug,
    name,
    seo: {
      title: text(content.seoTitle) || `Trekking in ${name} | Tripophile`,
      description: text(content.seoDescription) || `Explore trekking in ${name} with Tripophile. Browse mountain trails and trekking experiences.`,
    },
    hero: {
      label: `Trekking in ${name}`,
      heading: text(content.heroHeading) || "Find your trail.",
      accent: text(content.heroAccent) || `Discover ${name}.`,
      description: text(content.heroDescription) || `Explore mountain trails and trekking experiences in ${name}.`,
      cta: "Explore Treks",
      target: "trek-explorer", // id of the section the button scrolls to
      image: text(content.heroImage?.url) || cover?.image || FALLBACK_HERO_IMAGE,
      imageAlt: text(content.heroImage?.alt) || cover?.imageAlt || `Trekking in ${name}`,
    },
    treks,
    sections: [
      quickFacts(name, content, treks),
      {
        type: "trek-explorer",
        id: "trek-explorer",
        eyebrow: "Explore the trails",
        title: { lead: "Find your next ", highlight: "mountain adventure.", tail: "" },
        subtitle:
          text(content.explorerSubtitle) || `Discover a collection of mountain experiences across ${name} and find a journey that matches your interests.`,
        allLabel: "All Treks",
        categories,
        durations: [
          { id: "short", label: "Up to 3 days", max: 3 },
          { id: "medium", label: "4 to 5 days", min: 4, max: 5 },
          { id: "long", label: "6 days or more", min: 6 },
        ],
        priceSort: true, // offered only when every trek has a price
        emptyState: "No treks match your search. Try a different name or clear the filters to see every trek.",
        note: "Trek requirements, fitness levels and conditions vary. Please confirm the details of any trek with a qualified travel organizer before you decide.",
      },
      cards.length
        ? {
            type: "trail-categories",
            id: "trail-categories",
            target: "trek-explorer", // id of the explorer section these cards filter and scroll to
            title: { lead: "Choose your ", highlight: "kind of trail.", tail: "" },
            subtitle: text(content.trailSubtitle) || "Different landscapes, different experiences and countless reasons to explore.",
            items: cards,
          }
        : null,
      FEATURES,
      faqs.length
        ? { type: "faq", id: "faq", title: { lead: "Before you ", highlight: "hit the trail.", tail: "" }, subtitle: "A few things worth knowing as you start to plan.", items: faqs }
        : null,
      CTA,
    ].filter(Boolean),
  };
}
