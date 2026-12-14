import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogDetailPage from "@/components/blog/BlogDetailPage";
import { getLatestArticles, getPublishedArticle } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Every published article in MongoDB has a page here; drafts and unknown slugs are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) return {};
  return seoMetadata(article.seo, { path: `/blog/${article.slug}` });
}

export default async function BlogArticleRoute({ params }) {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) notFound();
  return <BlogDetailPage article={article} latest={await getLatestArticles(slug)} />;
}
