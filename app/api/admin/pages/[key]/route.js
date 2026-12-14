import { adminRoute } from "@/lib/auth/adminApi";
import { fail, json, readJson } from "@/lib/auth/request";
import { cleanFields, fieldsOf, requiredErrors } from "@/lib/content/fields";
import { checkSitePage, mergeSitePage, sitePage, sitePageEditor } from "@/lib/content/sitePages";
import { revalidateContent } from "@/lib/content/revalidate";
import SitePage from "@/models/SitePage";

// Admin Pages & Policies: read and save one page's editable content. Rich text is sanitized and
// images must point at permanent storage (lib/content/fields.js); every link is checked.

export const dynamic = "force-dynamic";

const notFound = () => fail(404, "This page cannot be edited.", { code: "not_found" });

export const GET = adminRoute(async (request, { params }) => {
  if (!sitePage(params.key)) return notFound();
  const doc = await SitePage.findOne({ key: params.key }).lean();
  return json({ page: mergeSitePage(params.key, doc?.values) });
});

export const PUT = adminRoute(async (request, { params }) => {
  const key = params.key;
  if (!sitePage(key)) return notFound();
  const body = await readJson(request, 500_000);
  if (!body) return fail(400, "Invalid request.", { code: "bad_request" });
  const fields = fieldsOf(sitePageEditor(key));
  const cleaned = cleanFields(fields, body);
  const { values, fieldErrors } = checkSitePage(key, cleaned, requiredErrors(fields, cleaned));
  if (Object.keys(fieldErrors).length) return fail(400, Object.values(fieldErrors)[0], { code: "validation", fieldErrors });
  await SitePage.findOneAndUpdate({ key }, { $set: { values } }, { upsert: true, setDefaultsOnInsert: true });
  // The header and footer are on every page.
  revalidateContent(["pages"], { layout: key === "header-footer" });
  return json({ page: mergeSitePage(key, values) });
});
