import mongoose from "mongoose";

// Building blocks shared by the content models.

/** An image reference: uploaded media (/api/media/<id>), a local project file or a library photo. */
export const ImageSchema = new mongoose.Schema(
  { id: String, url: { type: String, required: true }, name: String, alt: { type: String, default: "" }, mediaId: String },
  { _id: false }
);

export const PUBLISH_STATUSES = ["Draft", "Published"];

/** Repeater rows keep the editor's own string ids, so reordering and editing stay stable. */
export const rowSchema = (fields) => new mongoose.Schema({ _id: String, ...fields }, { _id: false });

/** Common options: timestamps, and `id` as a string in JSON for the admin. */
export const modelOptions = (extra = {}) => ({
  timestamps: true,
  minimize: false,
  toJSON: {
    virtuals: false,
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = String(ret._id);
      delete ret._id;
      return ret;
    },
  },
  ...extra,
});

/** One itinerary day (treks and destinations): optional photo, rich text details. */
export const itineraryRow = rowSchema({ title: String, details: String, distance: String, altitude: String, image: { type: ImageSchema, default: null } });

export const modelFor = (name, schema) => mongoose.models[name] ?? mongoose.model(name, schema);
