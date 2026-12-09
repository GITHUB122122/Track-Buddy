import { notFound } from "next/navigation";
import BlogDetailPage from "@/components/blog/BlogDetailPage";
import { getArticle, getArticleSlugs } from "@/data/blog";

// Only slugs in data/blog.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.seo.title,
    description: article.seo.description,
  };
}

export default async function BlogArticleRoute({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <BlogDetailPage article={article} />;
}
