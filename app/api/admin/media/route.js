import { adminRoute } from "@/lib/auth/adminApi";
import { fail, json } from "@/lib/auth/request";
import { createMedia } from "@/lib/content/media";
import { toPlain } from "@/lib/content/serialize";
import Media from "@/models/Media";

export const dynamic = "force-dynamic";

export const GET = adminRoute(async () => {
  const docs = await Media.find().sort({ createdAt: -1 });
  return json({ items: docs.map(toPlain) });
});

/** Upload one or more images (multipart field "file"). */
export const POST = adminRoute(
  async (request) => {
    let form;
    try {
      form = await request.formData();
    } catch {
      return fail(400, "Invalid upload.", { code: "bad_request" });
    }
    const files = form.getAll("file").slice(0, 20);
    if (!files.length) return fail(400, "Choose an image to upload.", { code: "validation" });
    const items = [];
    const errors = [];
    for (const file of files) {
      const { media, error } = await createMedia(file, { alt: form.get("alt") ?? "" });
      if (error) errors.push(`${file.name || "File"}: ${error}`);
      else items.push(toPlain(media));
    }
    if (!items.length) return fail(400, errors[0], { code: "invalid_image", errors });
    return json({ items, errors }, 201);
  },
  { multipart: true }
);
