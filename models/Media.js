import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

// Media library entry. Uploaded files live in GridFS (bucket "media"); `url` is the stable public
// address /api/media/<this id>, so replacing the file keeps every page that uses it working.
// Library photos imported from the static site keep their original URL and have no fileId.
const mediaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    alt: { type: String, default: "" },
    url: { type: String, required: true, index: true },
    fileId: { type: mongoose.Schema.Types.ObjectId, default: null },
    contentType: { type: String, default: "" },
    size: { type: Number, default: 0 },
    source: { type: String, default: "Uploaded" }, // Uploaded | Website photo library
    status: { type: String, default: "Uploaded" },
    importKey: { type: String, unique: true, sparse: true },
  },
  modelOptions()
);

export default modelFor("Media", mediaSchema);
