import "server-only";
import mongoose from "mongoose";
import { deleteUserTokens } from "@/lib/auth/accountTokens";
import { fail, json, readJson } from "@/lib/auth/request";
import Enquiry from "@/models/Enquiry";
import Review from "@/models/Review";
import Session from "@/models/Session";
import User from "@/models/User";

// Admin Customers section (app/api/admin/customers). Callers are already authorised by adminRoute.
// Only "user" accounts are listed or changed here: admin accounts can never be viewed, disabled or
// edited through these endpoints. Password hashes and tokens are never selected.

const MAX_LIST = 2000;
const CUSTOMER = { role: "user" };
const STATUS_LABEL = { active: "Active", disabled: "Disabled" };
const STATUS_VALUE = { Active: "active", Disabled: "disabled" };

const iso = (date) => (date ? new Date(date).toISOString() : null);
const toRow = (user) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  phone: user.phone ?? "",
  status: STATUS_LABEL[user.status] ?? "Active",
  verified: user.emailVerifiedAt ? "Verified" : "Unverified",
  createdAt: iso(user.createdAt),
  lastLoginAt: iso(user.lastLoginAt),
});

const notFound = () => fail(404, "This customer no longer exists.", { code: "not_found" });
const findCustomer = (id) => (mongoose.isValidObjectId(id) ? User.findOne({ _id: id, ...CUSTOMER }) : null);

export async function listCustomers() {
  const users = await User.find(CUSTOMER).sort({ createdAt: -1 }).limit(MAX_LIST).lean();
  return json({ items: users.map(toRow), capped: users.length === MAX_LIST });
}

export async function getCustomer(id) {
  const user = await findCustomer(id)?.lean();
  if (!user) return notFound();
  const [enquiries, reviews, sessions] = await Promise.all([
    Enquiry.find({ email: user.email }).sort({ createdAt: -1 }).limit(100).select("type subject status receivedAt").lean(),
    Review.find({ customer: user._id }).sort({ createdAt: -1 }).limit(100).select("trip rating text status createdAt").lean(),
    Session.countDocuments({ user: user._id, kind: "customer", expiresAt: { $gt: new Date() } }),
  ]);
  return json({
    customer: {
      ...toRow(user),
      passwordChangedAt: iso(user.passwordChangedAt),
      activeSessions: sessions,
      enquiries: enquiries.map((e) => ({ id: String(e._id), type: e.type, subject: e.subject, status: e.status, receivedAt: e.receivedAt })),
      reviews: reviews.map((r) => ({ id: String(r._id), trip: r.trip, rating: r.rating, text: r.text, status: r.status, createdAt: iso(r.createdAt) })),
    },
  });
}

/** body: { status?: "Active" | "Disabled", verifyEmail?: true } */
export async function updateCustomer(id, request) {
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const user = await findCustomer(id);
  if (!user) return notFound();

  if ("status" in body) {
    const status = STATUS_VALUE[body.status];
    if (!status) return fail(400, "Choose a valid account status.", { code: "validation" });
    user.status = status;
  }
  if (body.verifyEmail === true && !user.emailVerifiedAt) user.emailVerifiedAt = new Date();
  await user.save();
  // A disabled account is signed out everywhere at once and its open email links stop working.
  if (user.status === "disabled") await Promise.all([Session.deleteMany({ user: user._id }), deleteUserTokens(user._id)]);
  return json({ item: toRow(user.toObject()) });
}
