import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogDetailPage from "@/components/blog/BlogDetailPage";
import { getLatestArticles, getPublishedArticle } from "@/lib/content/public";

// Every published article in MongoDB has a page here; drafts and unknown slugs are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) return {};
  return { title: article.seo.title, description: article.seo.description };
}

export default async function BlogArticleRoute({ params }) {
  await connection();
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  if (!article) notFound();
  return <BlogDetailPage article={article} latest={await getLatestArticles(slug)} />;
}
