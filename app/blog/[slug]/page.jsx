import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogDetailPage from "@/components/blog/BlogDetailPage";
import { getLatestArticles, getPublishedArticle } from "@/lib/content/public";
import JsonLd from "@/components/content/JsonLd";
import { siteUrl } from "@/lib/siteUrl";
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
  const base = await siteUrl();
  const posting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seo.description,
    image: article.seo.image && new URL(article.seo.image, base).href,
    datePublished: article.publicationDate || article.createdAt,
    author: article.author && { "@type": "Person", name: article.author },
    publisher: { "@type": "Organization", name: "Tripophile", url: base },
    mainEntityOfPage: `${base}/blog/${article.slug}`,
  };
  return (
    <>
      <JsonLd data={posting} />
      <BlogDetailPage article={article} latest={await getLatestArticles(slug)} />
    </>
  );
}
