// Builds the destination page config used by components/destinations/DestinationPage.jsx from a
// stored destination or from unsaved editor values (admin preview), so both render identically.
//
// Imported destinations keep their original page structure in `layout` (hero slides, section order,
// headings and the sections the editor does not manage, such as packages). The editor manages the
// first hero slide and the items of the quick facts, seasons, experiences and FAQ sections; its
// overview, attractions and gallery are inserted into that structure when filled in. Additional content
// sections are kept in the CMS but not shown on the public page.

import { regionSlug } from "@/lib/content/paths";
import { isListed, toTrekCard, trekHref } from "@/lib/content/trekView";
import { PROVISIONAL_NOTE } from "@/components/content/PackageSections";
import { packageListPath } from "@/lib/content/packageView";

const filled = (text) => typeof text === "string" && text.trim() !== "";

/**
 * Trek region ids a destination shows treks from: its Trek region field when set, otherwise its
 * slug and its name, all normalised the same way as trek regions (e.g. "himachal-pradesh").
 */
export function destinationRegionIds(data) {
  const chosen = regionSlug(data?.trekRegion);
  return new Set((chosen ? [chosen] : [data?.slug, regionSlug(data?.name)]).filter(Boolean));
}

/** Published, priced treks of the destination's region as carousel cards, linked to their pages. */
export function destinationTrekCards(data, treks = []) {
  const ids = destinationRegionIds(data);
  return (treks ?? [])
    .filter((t) => t.status === "Published" && isListed(t) && ids.has(regionSlug(t.region)))
    .map((t) => {
      const card = toTrekCard(t);
      return {
        id: card.slug || card.id,
        title: card.title,
        days: card.days,
        nights: card.nights,
        price: card.price,
        priceIndicative: card.priceIndicative,
        originalPrice: card.originalPrice,
        image: card.image,
        imageAlt: card.imageAlt,
        rating: card.rating,
        reviewCount: card.reviewCount,
        href: trekHref(t),
      };
    });
}

// The trek carousel ("Iconic Himalayan Trails" on imported pages). Pages without one get this section.
const TREKS_SECTION_ID = "iconic-trails";
const treksSection = (name, packages) => ({
  type: "packages",
  id: TREKS_SECTION_ID,
  title: { lead: "Iconic Trails of ", highlight: name, tail: "" },
  subtitle: "Explore the mountain trails that every adventure enthusiast dreams of.",
  packages,
});
const rows = (items = [], key) => (items ?? []).filter((item) => filled(item?.[key]));
const num = (value) => (Number(value) > 0 ? Number(value) : null);

const cards = (items, name) =>
  rows(items, "title").map((item) => ({ id: item._id, title: item.title, text: item.text, image: item.image?.url, imageAlt: item.image?.alt || `${item.title}, ${name}` }));

/** Editor rows merged over the imported items with the same id, so fields the editor lacks (notes) survive. */
const mergeItems = (original = [], items) => {
  const byId = new Map(original.filter((o) => o.id).map((o) => [o.id, o]));
  return items.map((item) => ({ ...(byId.get(item.id) ?? {}), ...item }));
};

/** `trekCards`: destinationTrekCards() for this destination; the trek carousel is hidden when empty. */
export function buildDestination(data, { trekCards = [], packageCards = [] } = {}) {
  const name = filled(data.name) ? data.name.trim() : "Untitled destination";
  const heading = filled(data.heroHeading) ? data.heroHeading.trim() : `Explore ${name}`;
  const price = num(data.heroPrice);
  const originalPrice = num(data.heroOriginalPrice);
  const cta = filled(data.heroCta) ? data.heroCta.trim() : "Explore Treks";
  const layout = data.layout ?? null;

  const savedFacts = rows(data.quickFacts, "label").map(({ icon, label, value }) => ({ icon: icon || "Compass", label, value }));
  // The Duration field is shown as the first quick fact unless a Duration fact was added by hand.
  const quickFacts =
    filled(data.duration) && !savedFacts.some((f) => /^duration$/i.test(f.label.trim()))
      ? [{ icon: "CalendarDays", label: "Duration", value: data.duration.trim() }, ...savedFacts]
      : savedFacts;
  const seasons = rows(data.seasons, "name").map((s) => ({ id: s._id, name: s.name, months: s.months, text: s.text, image: s.image?.url, imageAlt: s.image?.alt || `${name} in ${s.name}` }));
  const experiences = cards(data.experiences, name);
  const attractions = cards(data.attractions, name);
  const faqs = rows(data.faqs, "question").map(({ question, answer }) => ({ question, answer }));
  const gallery = (data.gallery ?? []).filter((img) => img?.url);
  // Additional content sections (customSections) stay editable in the admin but are not shown on the
  // public page; provisional notices appear with the itinerary and inclusions instead.

  const extras = {
    overview: filled(data.summary) || filled(data.introduction) ? { type: "overview", id: "overview", title: { lead: "Discover ", highlight: name, tail: "" }, summary: data.summary, introduction: data.introduction } : null,
    attractions: attractions.length ? { type: "experience-grid", id: "attractions", title: { lead: "Popular ", highlight: "attractions", tail: "" }, items: attractions } : null,
    gallery: gallery.length ? { type: "gallery", id: "gallery", name, images: gallery, exclude: [data.heroImage?.url], title: { lead: `${name} in `, highlight: "pictures", tail: "" } } : null,
    // Package sections shared with trek pages (components/content/PackageSections.jsx, ItineraryAccordion.jsx).
    highlights: rows(data.highlights, "text").length ? { type: "highlights", id: "highlights", title: { lead: "Trip ", highlight: "highlights", tail: "" }, items: rows(data.highlights, "text") } : null,
    itinerary: (data.itinerary ?? []).some((d) => filled(d?.title) || filled(d?.details))
      ? { type: "itinerary", id: "itinerary", title: { lead: "Day by day ", highlight: "itinerary", tail: "" }, note: data.provisional ? PROVISIONAL_NOTE : "", days: data.itinerary, duration: data.duration, gallery, cover: data.heroImage }
      : null,
    inclusions:
      rows(data.inclusions, "text").length || rows(data.exclusions, "text").length
        ? { type: "inclusions", id: "inclusions", title: { lead: "What's ", highlight: "included", tail: "" }, note: data.provisional ? PROVISIONAL_NOTE : "", inclusions: rows(data.inclusions, "text"), exclusions: rows(data.exclusions, "text") }
        : null,
    // Tour packages of this destination (admin Packages), each linked to its own page.
    packages: packageCards.length
      ? {
          type: "package-listing",
          id: "packages",
          title: { lead: `${name} tour `, highlight: "packages", tail: "" },
          subtitle: "Pick a starting plan and we will tailor it to your dates, group and budget.",
          packages: packageCards.slice(0, 6),
          moreHref: data.slug && packageCards.length > 6 ? packageListPath(data.slug) : null,
        }
      : null,
  };

  let sections;
  if (layout?.sections) {
    // Imported structure: replace the managed items, hide a managed section the editor emptied.
    const managed = { "quick-facts": quickFacts, seasons, "experience-grid": experiences, faq: faqs };
    const hasTreksSection = layout.sections.some((s) => s.id === TREKS_SECTION_ID);
    sections = layout.sections
      .map((section) => {
        // The trek carousel keeps its stored heading but always lists the region's live treks.
        if (section.id === TREKS_SECTION_ID) return trekCards.length ? { ...section, packages: trekCards } : null;
        if (!(section.type in managed)) return section;
        const items = managed[section.type];
        return items.length ? { ...section, items: section.type === "quick-facts" || section.type === "faq" ? items : mergeItems(section.items, items) } : null;
      })
      .filter(Boolean);
    const insertAfter = (type, section) => {
      if (!section) return;
      const index = sections.findIndex((s) => s.type === type);
      sections.splice(index < 0 ? 0 : index + 1, 0, section);
    };
    if (!hasTreksSection && trekCards.length) insertAfter("quick-facts", treksSection(name, trekCards));
    insertAfter("quick-facts", extras.overview);
    insertAfter(extras.overview ? "overview" : "quick-facts", extras.attractions);
    insertAfter(extras.overview ? "overview" : "quick-facts", extras.highlights);
    // Inserted last so it sits directly after the overview, before the highlights.
    insertAfter(extras.overview ? "overview" : "quick-facts", extras.gallery);
    insertAfter(["highlights", "gallery", "overview", "quick-facts"].find((t) => sections.some((s) => s.type === t)) ?? "quick-facts", extras.packages);
    const packageTail = [extras.itinerary, extras.inclusions].filter(Boolean);
    const faqAt = sections.findIndex((s) => s.type === "faq");
    sections.splice(faqAt < 0 ? sections.length : faqAt, 0, ...packageTail);
  } else {
    sections = [
      quickFacts.length && { type: "quick-facts", id: "quick-facts", label: `${name} at a glance`, items: quickFacts },
      extras.overview,
      extras.gallery,
      extras.highlights,
      extras.packages,
      trekCards.length && treksSection(name, trekCards),
      extras.attractions,
      extras.itinerary,
      extras.inclusions,
      seasons.length && { type: "seasons", id: "seasons", title: { lead: "Best time to ", highlight: "visit", tail: "" }, items: seasons },
      experiences.length && { type: "experience-grid", id: "experiences", title: { lead: "Featured ", highlight: "experiences", tail: "" }, items: experiences },
      faqs.length && { type: "faq", id: "faq", title: { lead: "Frequently asked ", highlight: "questions", tail: "" }, items: faqs, defaultOpen: 0 },
    ].filter(Boolean);
  }
  // Direct enquiry form (components/contact/TripEnquiry.jsx), right after the overview (else the quick
  // facts), before the itinerary and FAQs. Every destination page gets it.
  const enquiry = { type: "enquiry", id: "enquiry-section", kind: "destination", slug: data.slug ?? "", name, duration: data.duration ?? "", price, priceIndicative: !!data.priceIndicative, note: data.provisional ? PROVISIONAL_NOTE : "" };
  const enquiryAfter = ["overview", "quick-facts"].map((t) => sections.findIndex((s) => s.type === t)).find((i) => i >= 0) ?? -1;
  sections.splice(enquiryAfter + 1, 0, enquiry);

  // Detail page FAQ: forest green band with the hero photo beside the questions; its button opens the form.
  const faqImage = data.heroImage?.url ? data.heroImage : gallery[0] ?? null;
  sections = sections.map((s) => (s.type === "faq" ? { ...s, variant: "split", image: faqImage, ctaHref: "#enquiry" } : s));

  // Hero: the editor fields drive the first slide; imported pages keep their other slides.
  const firstSlide = {
    ...(layout?.hero?.slides?.[0] ?? {}),
    id: layout?.hero?.slides?.[0]?.id ?? "hero",
    heading,
    accent: filled(data.heroAccent) ? data.heroAccent.trim() : undefined,
    description: data.heroSubtitle ?? "",
    price,
    originalPrice,
    cta,
    image: data.heroImage?.url ?? null,
    imageAlt: data.heroImage?.alt || name,
  };
  // The carousel hero shows a price pair; without one, the simple photo hero is used.
  const carousel = price && originalPrice;
  const hero = carousel
    ? { heading: layout?.hero?.heading ?? `Explore ${name}`, label: layout?.hero?.label ?? `Featured ${name} journeys`, slides: [firstSlide, ...(layout?.hero?.slides?.slice(1) ?? [])] }
    : null;

  return {
    name,
    slug: data.slug ?? "",
    // Admin SEO fields first, then imported SEO values, then the name, summary and hero photo.
    seo: {
      title: data.seoTitle?.trim() || data.seo?.title || `Explore ${name} | Tripophile`,
      description: data.seoDescription?.trim() || data.seo?.description || data.summary || "",
      image: data.seoImage?.url || data.heroImage?.url || null,
    },
    hero,
    simpleHero: carousel
      ? null
      : { image: data.heroImage, eyebrow: [data.region, data.location].filter(filled).join(", "), title: heading, accent: firstSlide.accent, description: data.heroSubtitle, price, priceIndicative: !!data.priceIndicative, cta },
    sections,
    settings: layout?.settings ?? {},
    isEmpty: sections.length <= 1, // the enquiry form alone
  };
}
