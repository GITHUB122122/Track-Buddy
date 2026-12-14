import "server-only";
import mongoose from "mongoose";
import { fail, json, readJson } from "@/lib/auth/request";
import { cleanRequest, collections } from "@/lib/content/collections";
import { revalidateContent } from "@/lib/content/revalidate";
import { toAdminItem } from "@/lib/content/serialize";

// CRUD logic for /api/admin/content/[collection] (see app/api/admin/content). Callers are already
// authorised by adminRoute (lib/auth/adminApi.js).

const MAX_BODY = 2_000_000; // rich text articles with many sections

export const configFor = (name) => (Object.hasOwn(collections, name) ? collections[name] : null);
const notFound = () => fail(404, "This item no longer exists. It may have been deleted.", { code: "not_found" });
const invalid = (fieldErrors) =>
  fail(400, Object.values(fieldErrors)[0] ?? "Please check the highlighted fields.", { code: "validation", fieldErrors });

function duplicateError(error) {
  if (error?.code !== 11000) return null;
  const field = Object.keys(error.keyPattern ?? {})[0] ?? "slug";
  return fail(409, "This URL slug is already used by another item. Choose a different one.", {
    code: "duplicate",
    fieldErrors: { [field]: "This URL slug is already used. Choose a different one." },
  });
}

export async function listItems(name) {
  const config = configFor(name);
  if (!config) return notFound();
  const sort = config.ordered ? { order: 1, createdAt: 1 } : { createdAt: -1 };
  const docs = await config.model.find().sort(sort);
  return json({ items: docs.map((d) => toAdminItem(config, d)) });
}

export async function createItem(name, request, admin) {
  const config = configFor(name);
  if (!config || config.noCreate) return notFound();
  const body = await readJson(request, MAX_BODY);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const { values, fieldErrors } = cleanRequest(config, body, { admin });
  if (config.checkAsync) Object.assign(fieldErrors, await config.checkAsync(values, null));
  if (Object.keys(fieldErrors).length) return invalid(fieldErrors);
  if (config.ordered) {
    const last = await config.model.findOne().sort({ order: -1 }).select("order").lean();
    values.order = (last?.order ?? 0) + 1;
  }
  try {
    const doc = await config.model.create(values);
    revalidateContent(config.tags, { layout: config.revalidateLayout });
    return json({ item: toAdminItem(config, doc) }, 201);
  } catch (error) {
    return duplicateError(error) ?? Promise.reject(error);
  }
}

async function findDoc(config, id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return config.model.findById(id);
}

export async function getItem(name, id) {
  const config = configFor(name);
  const doc = config && (await findDoc(config, id));
  return doc ? json({ item: toAdminItem(config, doc) }) : notFound();
}

export async function updateItem(name, id, request, admin) {
  const config = configFor(name);
  const doc = config && (await findDoc(config, id));
  if (!doc) return notFound();
  const body = await readJson(request, MAX_BODY);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const existing = doc.toObject();
  const { values, fieldErrors } = cleanRequest(config, body, { existing, admin, partial: true });
  // Checks that need the database (e.g. a departure's trek exists); may fill in values.
  if (config.checkAsync) Object.assign(fieldErrors, await config.checkAsync(values, existing));
  if (Object.keys(fieldErrors).length) return invalid(fieldErrors);
  doc.set(values);
  try {
    await doc.save();
    revalidateContent(config.tags, { layout: config.revalidateLayout });
    return json({ item: toAdminItem(config, doc) });
  } catch (error) {
    return duplicateError(error) ?? Promise.reject(error);
  }
}

export async function deleteItem(name, id) {
  const config = configFor(name);
  const doc = config && (await findDoc(config, id));
  if (!doc) return notFound();
  await doc.deleteOne();
  revalidateContent(config.tags, { layout: config.revalidateLayout });
  return json({ ok: true });
}

/** Moves an item one place up (-1) or down (+1) in a manually ordered collection. */
export async function moveItem(name, id, request) {
  const config = configFor(name);
  if (!config?.ordered) return notFound();
  const body = await readJson(request);
  const direction = body?.direction === -1 ? -1 : body?.direction === 1 ? 1 : 0;
  if (!direction) return fail(400, "Invalid direction.", { code: "bad_request" });
  const list = await config.model.find().sort({ order: 1, createdAt: 1 });
  const from = list.findIndex((d) => String(d._id) === id);
  if (from < 0) return notFound();
  const to = from + direction;
  if (to >= 0 && to < list.length) {
    [list[from], list[to]] = [list[to], list[from]];
    await config.model.bulkWrite(list.map((d, i) => ({ updateOne: { filter: { _id: d._id }, update: { $set: { order: i + 1 } } } })));
    revalidateContent(config.tags, { layout: config.revalidateLayout });
  }
  const fresh = await config.model.find().sort({ order: 1, createdAt: 1 });
  return json({ items: fresh.map((d) => toAdminItem(config, d)) });
}
