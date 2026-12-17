import mongoose from "mongoose";
import { ImageSchema, PUBLISH_STATUSES, itineraryRow, modelFor, modelOptions, rowSchema } from "./shared.js";

// Destination page. Editor fields (destinationEditor) build the hero, quick facts, seasons,
// attractions, experiences, FAQs, overview, gallery and extra sections. `layout` keeps the section
// order of the page and the sections the editor does not manage (packages, trust, features...),
// imported unchanged from the static site so the existing page structure is preserved.
const imageRow = (fields) => rowSchema({ ...fields, image: { type: ImageSchema, default: null } });

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    region: { type: String, default: "" },
    trekRegion: { type: String, default: "" }, // trek region shown in the trek carousel (empty: match the name)
    location: { type: String, default: "" },
    heroImage: { type: ImageSchema, default: null },
    gallery: { type: [ImageSchema], default: [] },
    heroHeading: { type: String, default: "" },
    heroAccent: { type: String, default: "" },
    heroCta: { type: String, default: "" },
    heroSubtitle: { type: String, default: "" },
    heroPrice: { type: Number, default: null },
    heroOriginalPrice: { type: Number, default: null },
    priceIndicative: { type: Boolean, default: false }, // demonstration price, shown as indicative until confirmed
    summary: { type: String, default: "" },
    introduction: { type: String, default: "" },
    quickFacts: { type: [rowSchema({ icon: String, label: String, value: String })], default: [] },
    seasons: { type: [imageRow({ name: String, months: String, text: String })], default: [] },
    attractions: { type: [imageRow({ title: String, text: String })], default: [] },
    experiences: { type: [imageRow({ title: String, text: String })], default: [] },
    faqs: { type: [rowSchema({ question: String, answer: String })], default: [] },
    // Package details shared with treks: duration, highlights, day by day itinerary, inclusions and exclusions.
    duration: { type: String, default: "" },
    highlights: { type: [rowSchema({ text: String })], default: [] },
    itinerary: { type: [itineraryRow], default: [] },
    inclusions: { type: [rowSchema({ text: String })], default: [] },
    exclusions: { type: [rowSchema({ text: String })], default: [] },
    provisional: { type: Boolean, default: false }, // sample itinerary and inclusions, flagged until confirmed
    customSections: { type: [rowSchema({ heading: String, body: String })], default: [] },
    // Header Destinations menu: the column it is listed in, and whether it is the menu's featured card.
    // Domestic, International or Pilgrimage (lib/content/navigation.js). The earlier values India and
    // Beyond Borders are still accepted and listed under Domestic and International.
    navCategory: { type: String, enum: ["Domestic", "International", "Pilgrimage", "India", "Beyond Borders"], default: "Domestic" },
    navFeatured: { type: Boolean, default: false },
    navTagline: { type: String, default: "" },
    // Imported page structure: hero slides, section order and unmanaged sections (see lib/content/destinations.js).
    layout: { type: mongoose.Schema.Types.Mixed, default: null },
    seo: { type: mongoose.Schema.Types.Mixed, default: null },
    // Search and sharing (admin SEO fields); empty values fall back to the name, summary and cover.
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    seoImage: { type: ImageSchema, default: null },
    status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", index: true },
    sample: { type: String, default: null },
    importKey: { type: String, unique: true, sparse: true },
  },
  modelOptions()
);

export default modelFor("Destination", destinationSchema);
