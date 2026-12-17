import mongoose from "mongoose";
import { ImageSchema, PUBLISH_STATUSES, itineraryRow, modelFor, modelOptions, rowSchema } from "./shared.js";

// Trek listing. Editor fields (app/admin/_data/editorSchemas.js trekEditor) plus the card fields the
// regional trekking pages use (categories, original price, rating), kept from the imported site data.
const trekSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    region: { type: String, default: "", index: true },
    location: { type: String, default: "" },
    price: { type: Number, default: null },
    originalPrice: { type: Number, default: null },
    priceIndicative: { type: Boolean, default: false }, // demonstration price, shown as indicative until confirmed
    duration: { type: String, default: "" },
    difficulty: { type: String, default: "" },
    altitude: { type: String, default: "" },
    season: { type: String, default: "" },
    summary: { type: String, default: "" },
    introduction: { type: String, default: "" },
    cover: { type: ImageSchema, default: null },
    gallery: { type: [ImageSchema], default: [] },
    departures: { type: [rowSchema({ date: String, note: String })], default: [] },
    highlights: { type: [rowSchema({ text: String })], default: [] },
    itinerary: { type: [itineraryRow], default: [] }, // details: rich text (older days hold plain text)
    provisional: { type: Boolean, default: false }, // sample itinerary and inclusions, flagged until confirmed
    inclusions: { type: [rowSchema({ text: String })], default: [] },
    exclusions: { type: [rowSchema({ text: String })], default: [] },
    faqs: { type: [rowSchema({ question: String, answer: String })], default: [] },
    categories: { type: [String], default: [] }, // trek explorer filter ids on the region page
    rating: { type: Number, default: null },
    reviewCount: { type: Number, default: null },
    // Header Treks menu: the featured card (most recently updated featured trek) and its short text.
    navFeatured: { type: Boolean, default: false },
    navTagline: { type: String, default: "" },
    order: { type: Number, default: 0 }, // editorial order of imported treks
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

export default modelFor("Trek", trekSchema);
