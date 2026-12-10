import mongoose from "mongoose";
import { modelFor, modelOptions } from "./shared.js";

export const ENQUIRY_STATUSES = ["New", "Contacted", "Converted", "Closed"];
export const EMAIL_STATUSES = ["pending", "sending", "sent", "failed", "skipped"];

// Delivery of one notification email. "sending" is claimed atomically before sending, so the same
// email is never sent twice. error holds a short code (e.g. EAUTH, ETIMEDOUT), never credentials.
const deliverySchema = new mongoose.Schema(
  {
    status: { type: String, enum: EMAIL_STATUSES, default: "pending" },
    at: { type: Date, default: null },
    error: { type: String, default: "" },
    attempts: { type: Number, default: 0 },
  },
  { _id: false }
);

// Contact, Build My Trip and partnership submissions. Private: only admin APIs can read them.
const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, default: "" },
    type: { type: String, default: "General" }, // General | Build My Trip | Partnership
    subject: { type: String, default: "" },
    travelers: { type: String, default: "" },
    message: { type: String, default: "" },
    details: { type: mongoose.Schema.Types.Mixed, default: {} }, // extra form answers
    status: { type: String, enum: ENQUIRY_STATUSES, default: "New", index: true },
    notes: { type: [new mongoose.Schema({ id: String, text: String, at: String, author: String }, { _id: false })], default: [] },
    receivedAt: { type: String, required: true }, // ISO timestamp
    // Email notifications, sent after the enquiry is saved. Older enquiries have no record.
    emailDelivery: {
      admin: { type: deliverySchema, default: undefined },
      customer: { type: deliverySchema, default: undefined },
    },
    // Hash of email, type and message, used to ignore an identical resubmission. Not returned by queries.
    fingerprint: { type: String, index: true, select: false },
  },
  modelOptions()
);

export default modelFor("Enquiry", enquirySchema);
