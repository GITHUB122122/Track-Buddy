// Converts Mongoose documents into plain JSON for the admin (string ids, ISO dates).

export function toPlain(doc) {
  const obj = typeof doc?.toJSON === "function" ? doc.toJSON() : { ...doc, id: String(doc._id) };
  delete obj._id;
  delete obj.__v;
  return JSON.parse(JSON.stringify(obj));
}

/** Admin item: plain document plus its public page (for the View button). */
export function toAdminItem(config, doc) {
  const item = toPlain(doc);
  delete item.importKey;
  const out = config.toClient ? config.toClient(item) : item;
  out.publicPath = config.publicPath?.(out) ?? null;
  return out;
}
