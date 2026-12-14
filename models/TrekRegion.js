import mongoose from "mongoose";
import { ImageSchema, PUBLISH_STATUSES, modelFor, modelOptions, rowSchema } from "./shared.js";

// Editable content of a regional trekking page (/treks/<slug>), managed in the admin under Trek
// Regions (trekRegionEditor). Every field is optional: the shared template
// (data/treks/template.js) fills gaps from the region's own published treks.
const trekRegionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    heroHeading: { type: String, default: "" },
    heroAccent: { type: String, default: "" },
    heroDescription: { type: String, default: "" },
    heroImage: { type: ImageSchema, default: null },
    quickFacts: { type: [rowSchema({ icon: String, label: String, value: String })], default: [] },
    categories: { type: [rowSchema({ label: String })], default: [] },
    explorerSubtitle: { type: String, default: "" },
    hideTrailCards: { type: Boolean, default: false },
    trailSubtitle: { type: String, default: "" },
    trailCards: {
      type: [rowSchema({ category: String, title: String, text: String, image: { type: ImageSchema, default: null } })],
      default: [],
    },
    hideFaq: { type: Boolean, default: false },
    faqs: { type: [rowSchema({ question: String, answer: String })], default: [] },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", index: true },
  },
  modelOptions()
);

export default modelFor("TrekRegion", trekRegionSchema);
