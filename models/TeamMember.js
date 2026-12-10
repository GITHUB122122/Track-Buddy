import mongoose from "mongoose";
import { ImageSchema, modelFor, modelOptions } from "./shared.js";

export const TEAM_STATUSES = ["Active", "Hidden"];

// Trek leader profile shown in the Trek Leaders carousel, in `order`.
const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    designation: { type: String, default: "" },
    experience: { type: String, default: "" },
    biography: { type: String, default: "" },
    photo: { type: ImageSchema, default: null },
    status: { type: String, enum: TEAM_STATUSES, default: "Active", index: true },
    order: { type: Number, default: 0, index: true },
    sample: { type: String, default: null },
    importKey: { type: String, unique: true, sparse: true },
  },
  modelOptions()
);

export default modelFor("TeamMember", teamMemberSchema);
