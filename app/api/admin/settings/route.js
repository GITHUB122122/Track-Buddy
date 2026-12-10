import { adminRoute } from "@/lib/auth/adminApi";
import { fail, json, readJson } from "@/lib/auth/request";
import { cleanSettings, mergeSettings } from "@/lib/content/settings";
import { revalidateContent } from "@/lib/content/revalidate";
import Setting from "@/models/Setting";

export const dynamic = "force-dynamic";

export const GET = adminRoute(async () => {
  const doc = await Setting.findOne({ key: "site" }).lean();
  return json({ settings: mergeSettings(doc) });
});

export const PUT = adminRoute(async (request) => {
  const body = await readJson(request);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const { values, fieldErrors } = cleanSettings(body);
  if (Object.keys(fieldErrors).length) return fail(400, Object.values(fieldErrors)[0], { code: "validation", fieldErrors });
  await Setting.findOneAndUpdate({ key: "site" }, { $set: values }, { upsert: true, setDefaultsOnInsert: true });
  revalidateContent(["settings"], { layout: true });
  return json({ settings: mergeSettings(values) });
});
