import mongoose from "mongoose";
import { PUBLISH_STATUSES, modelFor, modelOptions } from "./shared.js";

// A fixed group departure of a trek (admin Departures). Seats left and availability are calculated
// from capacity, booked and cancelled (lib/content/departures.js), never stored.
const departureSchema = new mongoose.Schema(
  {
    trek: { type: String, required: true, trim: true, index: true }, // trek slug
    trekName: { type: String, default: "" }, // copied from the trek on save, for admin lists
    startDate: { type: String, required: true, index: true }, // YYYY-MM-DD
    endDate: { type: String, default: "" },
    price: { type: Number, required: true, min: 1 },
    discount: { type: Number, default: 0, min: 0, max: 90 }, // percent
    capacity: { type: Number, required: true, min: 1 },
    booked: { type: Number, default: 0, min: 0 },
    cancelled: { type: Boolean, default: false },
    note: { type: String, default: "" },
    status: { type: String, enum: PUBLISH_STATUSES, default: "Draft", index: true },
  },
  modelOptions()
);

export default modelFor("Departure", departureSchema);
