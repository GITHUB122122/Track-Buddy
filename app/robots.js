import { siteUrl } from "@/lib/siteUrl";

// /robots.txt: the public website may be crawled; the admin panel, APIs and preview pages may not.

export const dynamic = "force-dynamic";

export default async function robots() {
  const base = await siteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
