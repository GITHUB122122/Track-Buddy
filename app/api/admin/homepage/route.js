import { adminRoute } from "@/lib/auth/adminApi";
import { fail, json, readJson } from "@/lib/auth/request";
import { cleanFields, fieldsOf, requiredErrors } from "@/lib/content/fields";
import { checkHomepage, homepageEditor, mergeHomepage } from "@/lib/content/homepage";
import { revalidateContent } from "@/lib/content/revalidate";
import Blog from "@/models/Blog";
import Destination from "@/models/Destination";
import HomePage from "@/models/HomePage";
import Trek from "@/models/Trek";

// Admin Homepage settings (admin Homepage page). Featured lists may only name published content.

export const dynamic = "force-dynamic";

async function publishedOptions() {
  const list = (model, title) =>
    model.find({ status: "Published" }).select(`slug ${title}`).lean().then((docs) => docs.map((d) => ({ value: d.slug, label: d[title] })));
  const [treks, destinations, blogs] = await Promise.all([list(Trek, "name"), list(Destination, "name"), list(Blog, "title")]);
  return { treks, destinations, blogs };
}

export const GET = adminRoute(async () => {
  const doc = await HomePage.findOne({ key: "home" }).lean();
  return json({ homepage: mergeHomepage(doc?.values) });
});

export const PUT = adminRoute(async (request) => {
  const body = await readJson(request, 200_000);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const fields = fieldsOf(homepageEditor(await publishedOptions()));
  const cleaned = cleanFields(fields, body);
  const { values, fieldErrors } = checkHomepage(cleaned, requiredErrors(fields, cleaned));
  if (Object.keys(fieldErrors).length) return fail(400, Object.values(fieldErrors)[0], { code: "validation", fieldErrors });
  await HomePage.findOneAndUpdate({ key: "home" }, { $set: { values } }, { upsert: true, setDefaultsOnInsert: true });
  revalidateContent(["homepage"]);
  return json({ homepage: mergeHomepage(values) });
});
