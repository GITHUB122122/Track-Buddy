import BlogDetailHero from "@/components/blog/BlogDetailHero";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import BlogArticle from "@/components/blog/BlogArticle";
import LatestBlogs from "@/components/blog/LatestBlogs";
import { getLatestArticles } from "@/data/blog";

/** Template used by every article at /blog/[slug]. */
export default function BlogDetailPage({ article }) {
  const latest = getLatestArticles(article.slug);

  return (
    <>
      <BlogDetailHero article={article} />
      <BlogBreadcrumb title={article.title} />

      {/* No overflow clipping on this wrapper, so the sidebar can stay sticky */}
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 lg:pt-12 lg:pb-24 xl:grid-cols-[minmax(0,1fr)_300px]">
        <BlogArticle article={article} />
        <LatestBlogs articles={latest} />
      </div>
    </>
  );
}
