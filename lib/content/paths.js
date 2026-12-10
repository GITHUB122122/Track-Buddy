// Public URL helpers shared by server and client code.

/** "Himachal Pradesh" -> "himachal-pradesh" (the regional trekking page slug). */
export const regionSlug = (region = "") =>
  String(region)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Stable public address of an uploaded media item. */
export const mediaUrl = (id) => `/api/media/${id}`;
