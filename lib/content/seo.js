// Page metadata from the admin SEO fields: meta title, description, social sharing image and the
// canonical address (relative; app/layout.jsx sets metadataBase from the site address).

const text = (v) => (typeof v === "string" ? v.trim() : "");
const urlOf = (image) => (typeof image === "string" ? image : image?.url) || null;

// Shared when a page has no image of its own.
export const DEFAULT_SHARE_IMAGE = "/images/brand/tripophile-logo.jpg";

/**
 * seo: { title, description, image } (image is a URL or an { url } image). Empty values fall back to
 * `fallback`. path: the page's canonical path, e.g. "/about".
 */
export function seoMetadata(seo = {}, { path, fallback = {}, robots } = {}) {
  const title = text(seo.title) || text(fallback.title);
  const description = text(seo.description) || text(fallback.description);
  const image = urlOf(seo.image) || urlOf(fallback.image) || DEFAULT_SHARE_IMAGE;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(path ? { url: path } : {}),
      siteName: "Tripophile",
      type: "website",
      images: [{ url: image }],
    },
    ...(robots ? { robots } : {}),
  };
}
