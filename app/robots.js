import { siteUrl } from "@/lib/siteUrl";

// /robots.txt: the public website may be crawled; the admin panel, APIs and preview pages may not.
// Uploaded images live under /api/media/ and stay crawlable (image search, social previews).

export const dynamic = "force-dynamic";

export default async function robots() {
  const base = await siteUrl();
  return {
    rules: [{ userAgent: "*", allow: ["/", "/api/media/"], disallow: ["/admin", "/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
