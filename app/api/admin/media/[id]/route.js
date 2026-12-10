import mongoose from "mongoose";
import { adminRoute } from "@/lib/auth/adminApi";
import { fail, json, readJson } from "@/lib/auth/request";
import { deleteMediaFile, findMediaUsage, replaceMediaFile } from "@/lib/content/media";
import { revalidateContent } from "@/lib/content/revalidate";
import { toPlain } from "@/lib/content/serialize";
import Media from "@/models/Media";

export const dynamic = "force-dynamic";

const find = (id) => (mongoose.isValidObjectId(id) ? Media.findById(id) : null);
const missing = () => fail(404, "This image no longer exists.", { code: "not_found" });

/** Rename or change the alt text. */
export const PATCH = adminRoute(async (request, { params }) => {
  const media = await find(params.id);
  if (!media) return missing();
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 200) : media.name;
  if (!name) return fail(400, "File name is required.", { code: "validation", fieldErrors: { name: "File name is required." } });
  media.name = name;
  if (typeof body.alt === "string") media.alt = body.alt.trim().slice(0, 300);
  await media.save();
  return json({ item: toPlain(media) });
});

/** Replace the image file (multipart field "file"); the URL is unchanged. */
export const PUT = adminRoute(
  async (request, { params }) => {
    const media = await find(params.id);
    if (!media) return missing();
    const form = await request.formData().catch(() => null);
    const { error } = await replaceMediaFile(media, form?.get("file"));
    if (error) return fail(400, error, { code: "invalid_image" });
    revalidateContent(["blogs", "treks", "destinations", "team"]);
    return json({ item: toPlain(media) });
  },
  { multipart: true }
);

/** Delete, unless the image is still used by content. */
export const DELETE = adminRoute(async (request, { params }) => {
  const media = await find(params.id);
  if (!media) return missing();
  const usage = await findMediaUsage(media.url);
  if (usage.length) {
    return fail(409, `This image is still used by ${usage.slice(0, 3).join(", ")}${usage.length > 3 ? ` and ${usage.length - 3} more` : ""}. Remove it there first.`, {
      code: "in_use",
      usage,
    });
  }
  await media.deleteOne();
  await deleteMediaFile(media.fileId);
  return json({ ok: true });
});
