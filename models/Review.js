import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

export const REVIEW_STATUSES = ["Pending", "Approved", "Rejected"];

// Customer review. Only Approved reviews are shown on the website.
const reviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true, trim: true, maxlength: 120 },
    trip: { type: String, default: "" },
    rating: { type: Number, min: 1, max: 5, default: null },
    text: { type: String, required: true, maxlength: 5000 },
    date: { type: String, default: "" }, // YYYY-MM-DD
    status: { type: String, enum: REVIEW_STATUSES, default: "Pending", index: true },
    order: { type: Number, default: 0 },
    sample: { type: String, default: null },
    importKey: { type: String, unique: true, sparse: true },
    // Set when a signed in customer submitted the review from their account. Never shown publicly.
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
  },
  modelOptions()
);

export default modelFor("Review", reviewSchema);
