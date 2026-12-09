// Starting content for the admin panel, built READ ONLY from the public website data so the admin
// shows what the site actually contains. Nothing here writes back to data/*.
//
// Every item uses the same shape as its editor (see editorSchemas.js) plus a few meta fields:
//   id, status, createdAt / updatedAt (ISO, set by local edits; null for original site content),
//   publicPath (existing public page, or null), sample (label for placeholder or demo content, or null)
//
// Fictional entries (demo enquiries, demo destinations, pending demo reviews) are marked with
// `sample` and shown with a visible label in the admin.

import { articles } from "@/data/blog";
import { getAllTrekRegions } from "@/data/treks";
import { getAllDestinations } from "@/data/destinations";
import { contact, images, testimonials } from "@/data/site";
import { trekLeaders } from "@/data/support";
import { formatDuration } from "@/utils/formatters";
import { blogEditor, destinationEditor, trekEditor } from "@/app/admin/_data/editorSchemas";
import { initialValues } from "@/app/admin/_components/editor/editorUtils";

// Deterministic ids, so server and browser renders of the seed match.
let seedCount = 0;
const uid = () => `seed-${++seedCount}`;

const escape = (text = "") => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const photo = (url, alt = "", name = "Website photo") => (url ? { id: uid(), url, alt, name } : null);
const meta = (overrides) => ({ status: "Published", createdAt: null, updatedAt: null, publicPath: null, sample: null, ...overrides });
const withItemIds = (list = []) => list.map((item) => ({ _id: uid(), ...item }));

/* Blogs: data/blog.js */
const articleHtml = (a) =>
  [
    ...a.intro.map((p) => `<p>${escape(p)}</p>`),
    ...a.articleSections.flatMap((s) => [
      `<h2>${escape(s.heading)}</h2>`,
      ...s.paragraphs.map((p) => `<p>${escape(p)}</p>`),
      s.image ? `<img src="${s.image}" alt="${escape(s.imageAlt ?? "")}">` : "",
    ]),
  ].join("");

const blogs = articles.map((a) => ({
  ...initialValues(blogEditor),
  id: `blog-${a.slug}`,
  title: a.title,
  headingAccent: a.headingAccent ?? "",
  slug: a.slug,
  excerpt: a.excerpt,
  category: a.category,
  author: "",
  publicationDate: a.publicationDate ?? "",
  cover: photo(a.coverImage, a.imageAlt),
  content: articleHtml(a),
  ...meta({ publicPath: `/blog/${a.slug}` }),
}));

/* Treks: data/treks (prices and durations come from the destination placeholders) */
const treks = getAllTrekRegions().flatMap((region) =>
  region.treks.map((t) => ({
    ...initialValues(trekEditor),
    id: `trek-${t.id}`,
    name: t.title,
    slug: t.slug,
    region: region.name,
    price: t.price ? String(t.price) : "",
    duration: t.days ? formatDuration(t.days, t.nights) : "",
    summary: t.description ?? "",
    cover: photo(t.image, t.imageAlt),
    ...meta({ publicPath: `/treks/${region.slug}`, sample: t.isPlaceholder ? "Sample price" : null }),
  }))
);

/* Destinations: data/destinations, plus clearly labelled demo drafts without public pages */
const realDestinations = getAllDestinations().map((d) => {
  const slide = d.hero?.slides?.[0] ?? {};
  const section = (type) => d.sections.find((s) => s.type === type);
  const facts = section("quick-facts");
  return {
    ...initialValues(destinationEditor),
    id: `destination-${d.slug}`,
    name: d.name,
    slug: d.slug,
    region: facts?.items.find((f) => f.label === "Landscape")?.value ?? "",
    location: facts?.items.find((f) => f.label === "Region")?.value ?? "",
    heroImage: photo(slide.image, slide.imageAlt),
    heroHeading: slide.heading ?? "",
    heroAccent: slide.accent ?? "",
    heroSubtitle: slide.description ?? "",
    heroPrice: slide.price ? String(slide.price) : "",
    heroOriginalPrice: slide.originalPrice ? String(slide.originalPrice) : "",
    heroCta: slide.cta ?? "",
    summary: d.seo?.description ?? "",
    quickFacts: withItemIds(facts?.items.map(({ icon, label, value }) => ({ icon, label, value }))),
    seasons: withItemIds(
      section("seasons")?.items.map((s) => ({ name: s.name, months: s.months, text: s.text, image: photo(s.image, s.imageAlt) }))
    ),
    experiences: withItemIds(section("experience-grid")?.items.map((e) => ({ title: e.title, text: e.text, image: photo(e.image, e.imageAlt) }))),
    faqs: withItemIds(section("faq")?.items.map(({ question, answer }) => ({ question, answer }))),
    ...meta({ publicPath: `/destinations/${d.slug}`, sample: slide.isPlaceholder ? "Sample prices" : null }),
  };
});

const demoDestinations = [
  ["Himachal Pradesh", images.lakeView],
  ["Kashmir", images.alpineLake],
  ["Ladakh", images.mountainRoad],
].map(([name, url]) => ({
  ...initialValues(destinationEditor),
  id: `destination-demo-${name.toLowerCase().replace(/\s+/g, "-")}`,
  name,
  slug: name.toLowerCase().replace(/\s+/g, "-"),
  region: "Indian Himalayas",
  location: "India",
  heroImage: photo(url, ""),
  heroHeading: `Explore ${name}`,
  summary: "Demo draft for testing the editor. This destination has no public page yet.",
  ...meta({ status: "Draft", sample: "Demo" }),
}));

/* Reviews: the website testimonials (marked as sample content in data/site.js) plus demo submissions */
const reviews = [
  ...testimonials.map((t, i) => ({
    id: `review-site-${i + 1}`,
    author: t.name,
    trip: t.trip ?? "",
    rating: t.rating ? String(t.rating) : "",
    text: t.quote,
    date: "",
    ...meta({ status: "Approved", publicPath: "/reviews", sample: "Sample review" }),
  })),
  ...[
    ["Demo Reviewer One", "Nag Tibba Trek", "4", "Demo submission waiting for moderation. Use Approve or Reject to try the review workflow."],
    ["Demo Reviewer Two", "Brahmatal Trek", "5", "Second demo submission for testing moderation. Not a real customer review."],
  ].map(([author, trip, rating, text], i) => ({
    id: `review-demo-${i + 1}`,
    author,
    trip,
    rating,
    text,
    date: "",
    ...meta({ status: "Pending", sample: "Demo" }),
  })),
];

/* Trek leaders: the demonstration profiles in data/support.js */
const team = trekLeaders.team.map((m) => ({
  id: `team-${m.id}`,
  name: m.name,
  designation: m.designation,
  experience: m.experience ?? "",
  biography: m.biography,
  photo: photo(m.image, m.name),
  ...meta({ status: "Active", publicPath: "/trek-leaders", sample: m.isDemo ? "Demo profile" : null }),
}));

/* Enquiries: fictional, for testing the inbox only (the website forms do not store anything yet) */
const demoEnquiries = [
  ["Ananya Iyer", "Trek", "Kedarkantha Trek", "2 people", "2026-12-08", "New", "Looking for availability in the last week of December."],
  ["Rahul Mehta", "Group trip", "Office offsite, Uttarakhand", "6 or more", "2026-12-08", "New", "Team of 12 interested in a weekend trek in February."],
  ["Sara Khan", "Build My Trip", "Ladakh, next month", "3 to 5 people", "2026-12-07", "Contacted", "Budget ₹20,000 to ₹40,000 per person, flexible on dates."],
  ["Karan Joshi", "Trek", "Valley of Flowers Trek", "1 person", "2026-12-06", "New", "Is this trek suitable for a first time trekker?"],
  ["Meera Pillai", "Gift card", "Gift card enquiry", "", "2026-12-05", "Contacted", "Would like to gift a trek for an anniversary."],
  ["Himalaya Homestays", "Partnership", "Hospitality provider", "", "2026-12-04", "Converted", "We run homestays near Sankri and would like to partner."],
  ["Dev Malhotra", "Trek", "Har Ki Dun Trek", "2 people", "2026-12-03", "Closed", "Please share the itinerary for April."],
  ["Isha Kapoor", "Build My Trip", "Uttarakhand, flexible dates", "2 people", "2026-12-02", "New", "Couple getaway, flexible budget."],
  ["Nikhil Rao", "Trek", "Brahmatal Trek", "3 to 5 people", "2026-11-30", "Contacted", "Group of four friends, January dates."],
  ["Pooja Verma", "General", "Fitness preparation", "", "2026-11-28", "Closed", "How should I prepare for a moderate trek?"],
  ["Aditya Sen", "Trek", "Kuari Pass Trek", "1 person", "2026-11-26", "Converted", "Interested in the March batch."],
  ["Riya Das", "Group trip", "College group", "6 or more", "2026-11-23", "Contacted", "Group of 15 students in May."],
];
const enquiries = demoEnquiries.map(([name, type, subject, travelers, date, status, message], i) => ({
  id: `enquiry-demo-${i + 1}`,
  name,
  email: `${name.split(" ")[0].toLowerCase()}@example.com`,
  phone: i % 2 ? "" : `+91 90000 000${String(i + 1).padStart(2, "0")}`,
  type,
  subject,
  travelers,
  message,
  receivedAt: date,
  notes: [],
  ...meta({ status, sample: "Demo" }),
}));

/* Media: the shared photo library in data/site.js */
const humanize = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const media = Object.entries(images).map(([key, url]) => ({
  id: `media-${key}`,
  name: humanize(key),
  alt: "",
  url,
  source: "Website photo library",
  ...meta({ status: "In use" }),
}));

/* Settings: real contact details from data/site.js; empty where the site has no value yet */
const settings = {
  company: { name: "Tripophile Adventures", tagline: "", about: "" },
  contact: { phone: contact.phone, email: contact.email, address: contact.address, whatsapp: "" },
  social: { instagram: "", facebook: "", youtube: "", linkedin: "", x: "" },
  website: {
    metaTitle: "Tripophile, small group Himalayan treks & adventures",
    metaDescription: "Handpicked Himalayan treks, snow expeditions and road trips with certified leaders and groups capped at fourteen.",
    enquiryEmail: contact.email,
    maintenanceMode: false,
  },
  notifications: { newEnquiry: true, newReview: true, weeklySummary: false },
};

/** A fresh copy of the starting content, used when the admin store is created. */
export const createSeed = () => ({
  treks,
  destinations: [...realDestinations, ...demoDestinations],
  blogs,
  enquiries,
  reviews,
  team,
  media,
  settings,
});
