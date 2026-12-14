import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

// Pages & Policies: one document per editable page (key, e.g. "about" or "header-footer"). `values`
// holds the editor fields (lib/content/sitePages.js), cleaned by the admin API before saving.
const sitePageSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    values: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  modelOptions()
);

export default modelFor("SitePage", sitePageSchema);
