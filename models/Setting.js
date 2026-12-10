import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

// Website settings: a single document (key "site") edited on the admin Settings page.
const settingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    company: { type: mongoose.Schema.Types.Mixed, default: {} },
    contact: { type: mongoose.Schema.Types.Mixed, default: {} },
    social: { type: mongoose.Schema.Types.Mixed, default: {} },
    website: { type: mongoose.Schema.Types.Mixed, default: {} },
    notifications: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  modelOptions()
);

export default modelFor("Setting", settingSchema);
