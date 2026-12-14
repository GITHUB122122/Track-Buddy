import { readingTime } from "@/lib/content/richText";

// Maps a stored blog (or unsaved editor values) to the article shape the public blog components use
// (BlogCard, BlogDetailHero, BlogArticle, LatestBlogs). Shared by the website and the admin preview.

export function toArticle(blog) {
  const title = blog.title?.trim() || "Untitled blog";
  const accent = blog.headingAccent?.trim();
  const split = accent && title.endsWith(accent) && title.length > accent.length;
  const excerpt = blog.excerpt?.trim() ?? "";
  return {
    id: blog.id ?? null,
    slug: blog.slug ?? "",
    title,
    headingLead: split ? title.slice(0, -accent.length).trim() : undefined,
    headingAccent: split ? accent : undefined,
    category: blog.category || "Uncategorised",
    excerpt,
    author: blog.author ?? "",
    coverImage: blog.cover?.url ?? null,
    imageAlt: blog.cover?.alt ?? "",
    publicationDate: blog.publicationDate || null,
    readingTime: readingTime(blog.content),
    content: blog.content ?? "",
    createdAt: blog.createdAt ?? null,
    // Admin SEO fields first, then the article title, excerpt and cover.
    seo: {
      title: blog.seoTitle?.trim() || `${title} | Tripophile Journal`,
      description: blog.seoDescription?.trim() || excerpt,
      image: blog.seoImage?.url || blog.cover?.url || null,
    },
  };
}

/** Newest first: by publication date, then by creation time. */
export const sortArticles = (articles) =>
  [...articles].sort((a, b) => {
    const da = a.publicationDate || a.createdAt?.slice(0, 10) || "";
    const db = b.publicationDate || b.createdAt?.slice(0, 10) || "";
    return db.localeCompare(da) || String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""));
  });

/** Card fields only, so the listing page does not send full articles to the browser. */
export const toCard = ({ slug, title, category, excerpt, coverImage, imageAlt, publicationDate, readingTime: time }) => ({
  slug,
  title,
  category,
  excerpt,
  coverImage,
  imageAlt,
  publicationDate,
  readingTime: time,
});
