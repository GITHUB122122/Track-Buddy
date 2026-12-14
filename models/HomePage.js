import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

// Homepage settings: a single document (key "home") edited on the admin Homepage page. `values` holds
// the editor fields (lib/content/homepage.js), cleaned by the admin API before saving.
const homePageSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    values: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  modelOptions()
);

export default modelFor("HomePage", homePageSchema);
