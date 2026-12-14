import mongoose from "mongoose";
import { ImageSchema, PUBLISH_STATUSES, modelFor, modelOptions } from "./shared.js";

// Blog article. Fields match the admin blog editor (app/admin/_data/editorSchemas.js) and the public
// article template. `content` is sanitized rich text HTML (lib/content/richText.js).
const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    headingAccent: { type: String, default: "" },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, default: "" },
    category: { type: String, default: "" },
    author: { type: String, default: "" },
    publicationDate: { type: String, default: "" }, // YYYY-MM-DD
    cover: { type: ImageSchema, default: null },
    content: { type: String, default: "" },
    // Search and sharing (admin SEO fields); empty values fall back to the name, summary and cover.
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    seoImage: { type: ImageSchema, default: null },
    status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", index: true },
    sample: { type: String, default: null }, // label for placeholder content imported from the static site
    importKey: { type: String, unique: true, sparse: true }, // set by the migration, keeps it idempotent
  },
  modelOptions()
);

export default modelFor("Blog", blogSchema);
