import "server-only";
import { headers } from "next/headers";

// The public site address for canonical URLs, social previews, the sitemap and robots.txt.
// Set SITE_URL (e.g. https://www.example.com) in production; without it the address of the current
// request is used.

export async function siteUrl() {
  const configured = process.env.SITE_URL?.trim();
  if (configured && /^https?:\/\/[^\s/]+/.test(configured)) return configured.replace(/\/+$/, "");
  const h = await headers();
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim();
  if (!/^[\w.-]+(:\d+)?$/.test(host)) return "http://localhost:3000";
  const proto = (h.get("x-forwarded-proto") ?? "").split(",")[0].trim() || (/^(localhost|127\.)/.test(host) ? "http" : "https");
  return `${proto === "http" ? "http" : "https"}://${host}`;
}
