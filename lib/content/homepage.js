import { images } from "@/data/site";
import { brandStats } from "@/data/brandStats";

// Homepage settings (admin Homepage page). One stored document of flat editor values, merged over
// defaults taken from the current homepage, so nothing changes until the admin saves. Shared by the
// admin editor (schema), the admin API (cleaning) and the public homepage (resolving).

/** Sections below the hero and statistics strip, in their default order. */
export const HOME_SECTIONS = [
  { value: "marquee", label: "Trail names strip" },
  { value: "trips", label: "Featured treks" },
  { value: "why", label: "Why Tripophile" },
  { value: "destinations", label: "Popular destinations" },
  { value: "experiences", label: "Adventure experiences" },
  { value: "departures", label: "Upcoming departures" },
  { value: "testimonials", label: "Testimonials" },
  { value: "journal", label: "Journal" },
  { value: "plan", label: "Callback form" },
];
const STAT_ICONS = ["Instagram", "Star", "MapPinned", "Users"];
export const CAROUSEL_SECONDS = { min: 3, max: 15, fallback: 5 };

const row = (id, fields) => ({ _id: id, ...fields });

export function homepageDefaults() {
  return {
    heroImage: { id: "hero-default", url: images.himalayaRange, name: "Himalayan range", alt: "Snow covered Himalayan range under evening cloud" },
    heroEyebrow: "Small group Himalayan adventures",
    heroHeadingLead: "Walk where the",
    heroHeadingRest: "maps go",
    heroAccent: "quiet.",
    heroDescription:
      "Handpicked trails, certified leaders and groups capped at fourteen. Every Tripophile trek is planned like an expedition, and feels like a trip with old friends.",
    heroPrimaryLabel: "Explore treks",
    heroPrimaryHref: "#trips",
    heroSecondaryLabel: "How we travel",
    heroSecondaryHref: "#why",
    hideCarousel: false,
    carouselSeconds: CAROUSEL_SECONDS.fallback,
    carouselItems: [],
    hideStats: false,
    stats: brandStats.map((s) => row(`stat-${s.id}`, { icon: s.icon, value: s.isPlaceholder ? "" : s.value ?? "", label: s.label })),
    featuredTreks: [],
    featuredDestinations: [],
    featuredBlogs: [],
    announcementOn: false,
    announcementText: "",
    announcementLinkLabel: "",
    announcementHref: "",
    announcementExpires: "",
    homeSections: HOME_SECTIONS.map((s) => row(`section-${s.value}`, { section: s.value, visibility: "Shown" })),
  };
}

/**
 * Editor schema. Options are published content as [{ value: slug, label: name }]; the carousel offers
 * treks and destinations as "trek:<slug>" and "destination:<slug>".
 */
export function homepageEditor({ treks = [], destinations = [], blogs = [] } = {}) {
  const carouselOptions = [
    ...treks.map((t) => ({ value: `trek:${t.value}`, label: `Trek: ${t.label}` })),
    ...destinations.map((d) => ({ value: `destination:${d.value}`, label: `Destination: ${d.label}` })),
  ];
  const picker = (name, label, itemLabel, options, help) => ({
    type: "repeater",
    name,
    label,
    itemLabel,
    addLabel: `Add ${itemLabel.toLowerCase()}`,
    help,
    fields: [{ name: "slug", label: itemLabel, type: "select", options, emptyLabel: `Choose a ${itemLabel.toLowerCase()}` }],
  });
  const link = "A page address such as /contact, a section such as #trips, or a full https:// link.";
  return {
    description: "Content of the public homepage. Saving updates the website immediately.",
    titleField: "heroHeadingLead",
    sections: [
      {
        id: "hero",
        title: "Hero",
        description: "The full screen banner at the top of the homepage.",
        fields: [
          { type: "image", name: "heroImage", label: "Background image", required: true, size: "lg", help: "Landscape photos work best." },
          { type: "text", name: "heroEyebrow", label: "Small heading", placeholder: "e.g. Small group Himalayan adventures" },
          { type: "text", name: "heroHeadingLead", label: "Heading, first line", required: true, half: true },
          { type: "text", name: "heroHeadingRest", label: "Heading, second line", half: true },
          { type: "text", name: "heroAccent", label: "Highlighted text", help: "Shown in golden yellow at the end of the heading.", half: true },
          { type: "textarea", name: "heroDescription", label: "Description" },
          { type: "text", name: "heroPrimaryLabel", label: "Main button label", required: true, half: true },
          { type: "text", name: "heroPrimaryHref", label: "Main button link", required: true, help: link, half: true },
          { type: "text", name: "heroSecondaryLabel", label: "Second button label", help: "Leave empty to hide the second button.", half: true },
          { type: "text", name: "heroSecondaryHref", label: "Second button link", help: link, half: true },
        ],
      },
      {
        id: "carousel",
        title: "Featured carousel",
        description: "The card on the right of the hero, on large screens.",
        fields: [
          { type: "switch", name: "hideCarousel", label: "Visibility", switchLabel: "Hide the featured carousel", half: true },
          { type: "number", name: "carouselSeconds", label: "Seconds per slide", help: `Between ${CAROUSEL_SECONDS.min} and ${CAROUSEL_SECONDS.max}.`, half: true },
          picker("carouselItems", "Slides", "Slide", carouselOptions, "In display order. Leave empty to show the newest published treks and destinations."),
        ],
      },
      {
        id: "stats",
        title: "Statistics",
        description: "The strip below the hero. A statistic without a value shows Updating.",
        fields: [
          { type: "switch", name: "hideStats", label: "Visibility", switchLabel: "Hide the statistics strip" },
          {
            type: "repeater",
            name: "stats",
            label: "Statistics",
            itemLabel: "Statistic",
            addLabel: "Add statistic",
            fields: [
              { name: "icon", label: "Icon", type: "select", options: STAT_ICONS, half: true },
              { name: "value", label: "Value", type: "text", placeholder: "e.g. 42.8K+", half: true },
              { name: "label", label: "Label", type: "text", placeholder: "e.g. Instagram Followers" },
            ],
          },
        ],
      },
      {
        id: "featured",
        title: "Featured content",
        description: "Choose and order what the homepage cards show. Leave a list empty to show the newest published items.",
        fields: [
          picker("featuredTreks", "Featured treks", "Trek", treks),
          picker("featuredDestinations", "Popular destinations", "Destination", destinations),
          picker("featuredBlogs", "Journal articles", "Article", blogs, "Up to three articles are shown."),
        ],
      },
      {
        id: "announcement",
        title: "Announcement",
        description: "A short notice above the hero heading.",
        fields: [
          { type: "switch", name: "announcementOn", label: "Visibility", switchLabel: "Show the announcement", half: true },
          { type: "date", name: "announcementExpires", label: "Hide after", help: "Optional. The last day it is shown.", half: true },
          { type: "text", name: "announcementText", label: "Text", placeholder: "e.g. Winter batches for Kedarkantha are open" },
          { type: "text", name: "announcementLinkLabel", label: "Link label", placeholder: "e.g. See dates", half: true },
          { type: "text", name: "announcementHref", label: "Link", help: link, half: true },
        ],
      },
      {
        id: "sections",
        title: "Sections",
        description: "Display order and visibility of the sections below the statistics strip. Sections removed from this list are hidden.",
        fields: [
          {
            type: "repeater",
            name: "homeSections",
            label: "Sections",
            itemLabel: "Section",
            addLabel: "Add section",
            fields: [
              { name: "section", label: "Section", type: "select", options: HOME_SECTIONS, half: true },
              { name: "visibility", label: "Visibility", type: "select", options: ["Shown", "Hidden"], half: true },
            ],
          },
        ],
      },
    ],
  };
}

const LINK = /^(\/(?!\/)[^\s"'<>]*|#[A-Za-z][\w-]*|https:\/\/[^\s"'<>]+)$/;

/**
 * Homepage rules on top of the generic field cleaning (lib/content/fields.js, server only, so the
 * admin API passes in its cleaned values and required field errors). Mutates and returns both.
 */
export function checkHomepage(values, fieldErrors = {}) {
  for (const name of ["heroPrimaryHref", "heroSecondaryHref", "announcementHref"]) {
    if (values[name] && !LINK.test(values[name])) fieldErrors[name] = "Use a page address (/contact), a section (#trips) or a full https:// link.";
  }
  if (values.heroSecondaryLabel && !values.heroSecondaryHref) fieldErrors.heroSecondaryHref = "Add a link for the second button.";
  const seconds = values.carouselSeconds;
  if (seconds != null && (seconds < CAROUSEL_SECONDS.min || seconds > CAROUSEL_SECONDS.max)) {
    fieldErrors.carouselSeconds = `Choose between ${CAROUSEL_SECONDS.min} and ${CAROUSEL_SECONDS.max} seconds.`;
  }
  if (values.stats.some((s) => !s.label || !s.icon)) fieldErrors.stats = "Every statistic needs an icon and a label.";
  if (values.announcementOn && !values.announcementText) fieldErrors.announcementText = "Add the announcement text, or turn it off.";
  if (values.announcementLinkLabel && !values.announcementHref) fieldErrors.announcementHref = "Add a link for the link label.";
  // Lists keep only chosen, distinct items.
  const distinct = (rows, key) => rows.filter((r, i) => r[key] && rows.findIndex((x) => x[key] === r[key]) === i);
  for (const name of ["carouselItems", "featuredTreks", "featuredDestinations", "featuredBlogs"]) values[name] = distinct(values[name], "slug");
  values.homeSections = distinct(values.homeSections, "section").map((r) => ({ ...r, visibility: r.visibility || "Shown" }));
  return { values, fieldErrors };
}

/** Stored values over the defaults (fields missing from older saves keep their default). */
export function mergeHomepage(stored) {
  const base = homepageDefaults();
  if (!stored || typeof stored !== "object") return base;
  for (const key of Object.keys(base)) if (key in stored && stored[key] !== undefined) base[key] = stored[key];
  return base;
}

/** Visible sections below the stats strip, in display order. */
export const visibleSections = (values) =>
  (values.homeSections ?? []).filter((r) => r.visibility !== "Hidden" && HOME_SECTIONS.some((s) => s.value === r.section)).map((r) => r.section);

/** Orders `items` by the chosen slugs; with no choice, returns `fallback(items)`. */
export function pickBySlug(items, rows, slugOf, fallback = (all) => all) {
  const slugs = (rows ?? []).map((r) => r.slug).filter(Boolean);
  if (!slugs.length) return fallback(items);
  return slugs.map((slug) => items.find((item) => slugOf(item) === slug)).filter(Boolean);
}

/** The announcement when it is on, has text and has not expired (the expiry date is the last day shown). */
export function activeAnnouncement(values, today = new Date().toISOString().slice(0, 10)) {
  if (!values.announcementOn || !values.announcementText) return null;
  if (values.announcementExpires && values.announcementExpires < today) return null;
  return { text: values.announcementText, linkLabel: values.announcementLinkLabel || "", href: values.announcementHref || "" };
}
