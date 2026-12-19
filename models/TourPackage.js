import mongoose from "mongoose";
import { ImageSchema, PUBLISH_STATUSES, itineraryRow, modelFor, modelOptions, rowSchema } from "./shared.js";

// Tour package of a destination (admin Packages), e.g. a 5 day Bali plan. Each destination can have
// any number of packages, each with its own page at /destinations/<destination>/packages/<slug>.
// A separate collection, so destinations and their pages are unchanged.
const tourPackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    destination: { type: String, default: "", index: true }, // destination slug, e.g. "bali"
    cover: { type: ImageSchema, default: null },
    gallery: { type: [ImageSchema], default: [] },
    price: { type: Number, default: null },
    originalPrice: { type: Number, default: null },
    priceIndicative: { type: Boolean, default: false }, // shown as indicative until the client confirms it
    duration: { type: String, default: "" },
    // Travel categories for the Explore Packages page (PACKAGE_CATEGORIES in lib/content/packageView.js).
    categories: { type: [String], default: [] },
    route: { type: String, default: "" }, // e.g. "2 nights Ubud, 2 nights Seminyak"
    summary: { type: String, default: "" },
    introduction: { type: String, default: "" },
    highlights: { type: [rowSchema({ text: String })], default: [] },
    accommodation: { type: String, default: "" },
    meals: { type: String, default: "" },
    transport: { type: String, default: "" },
    itinerary: { type: [itineraryRow], default: [] },
    provisional: { type: Boolean, default: false }, // sample itinerary, inclusions and price, flagged until confirmed
    inclusions: { type: [rowSchema({ text: String })], default: [] },
    exclusions: { type: [rowSchema({ text: String })], default: [] },
    faqs: { type: [rowSchema({ question: String, answer: String })], default: [] },
    order: { type: Number, default: null }, // optional listing order; lower first, then by price
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    seoImage: { type: ImageSchema, default: null },
    status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", index: true },
    sample: { type: String, default: null },
    importKey: { type: String, unique: true, sparse: true },
  },
  modelOptions()
);

export default modelFor("TourPackage", tourPackageSchema);
