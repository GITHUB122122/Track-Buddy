"use client";

import BlogDetailPage from "@/components/blog/BlogDetailPage";
import { sortArticles, toArticle } from "@/lib/content/blogView";
import { isRichTextEmpty } from "@/lib/content/richText";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";
import { EmptyPreviewNote } from "@/app/admin/_components/preview/previewBlocks";

/** Blog preview: the public article template (BlogDetailPage) rendering the unsaved editor values. */
export default function BlogPreview({ data }) {
  const { data: store } = useAdminStore();
  // The sidebar shows the published Latest Blogs list, as on the website.
  const latest = sortArticles(store.blogs.filter((b) => b.status === "Published").map(toArticle))
    .filter((a) => a.slug !== data.slug)
    .slice(0, 5);
  return <BlogDetailPage article={toArticle(data)} latest={latest} emptyNote={isRichTextEmpty(data.content) ? <EmptyPreviewNote singular="blog" /> : null} />;
}
