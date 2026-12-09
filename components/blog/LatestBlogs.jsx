import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";
import { formatPublicationDate } from "@/data/blog";

/**
 * Compact list of other articles. Sticks below the fixed header on large screens and scrolls
 * internally if it ever grows taller than the viewport; on smaller screens it sits under the article.
 */
export default function LatestBlogs({ articles }) {
  if (articles.length === 0) return null;

  return (
    <aside
      aria-labelledby="latest-blogs-heading"
      className="rounded-2xl border border-[#0F2A24]/10 bg-white p-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8.5rem)] lg:self-start lg:overflow-y-auto"
    >
      <h2 id="latest-blogs-heading" className="font-display text-[1.375rem] leading-tight font-bold tracking-tight text-[#0F2A24]">
        Latest Blogs
      </h2>

      <ul className="mt-3 divide-y divide-[#0F2A24]/[0.08]">
        {articles.map((article) => {
          const date = formatPublicationDate(article.publicationDate);
          return (
            <li key={article.slug}>
              <Link
                href={`/blog/${article.slug}`}
                className="group flex items-center gap-3.5 py-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
              >
                <span className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-xl">
                  <SafeImage src={article.coverImage} alt="" fill sizes="60px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 text-sm leading-snug font-semibold text-[#0F2A24] transition-colors group-hover:text-[#2F7A55]">
                    {article.title}
                  </span>
                  {date && <span className="mt-1 block text-xs text-[#0F2A24]/50">{date}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/blog"
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F7A55] transition-colors hover:text-[#0F2A24]"
      >
        View All Blogs
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </Link>
    </aside>
  );
}
