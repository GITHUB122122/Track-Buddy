"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogDetailHero from "@/components/blog/BlogDetailHero";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import LatestBlogs from "@/components/blog/LatestBlogs";
import { getLatestArticles } from "@/data/blog";
import { htmlToText } from "@/app/admin/_lib/sanitizeHtml";
import { EmptyPreviewNote, RichText, filled } from "@/app/admin/_components/preview/previewBlocks";

const WORDS_PER_MINUTE = 200; // same estimate as data/blog.js

/** Blog article preview using the public article hero, breadcrumb and Latest Blogs sidebar. */
export default function BlogPreview({ data }) {
  const title = filled(data.title) ? data.title.trim() : "Untitled blog";
  const accent = data.headingAccent?.trim();
  const split = accent && title.endsWith(accent) && title.length > accent.length;
  const words = htmlToText(data.content).split(/\s+/).filter(Boolean).length;

  const article = {
    title,
    headingLead: split ? title.slice(0, -accent.length).trim() : undefined,
    headingAccent: split ? accent : undefined,
    category: data.category || "Uncategorised",
    coverImage: data.cover?.url,
    imageAlt: data.cover?.alt || "",
    publicationDate: data.publicationDate || null,
    readingTime: `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`,
  };

  return (
    <>
      <BlogDetailHero article={article} />
      <BlogBreadcrumb title={title} />
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 lg:pt-12 lg:pb-24 xl:grid-cols-[minmax(0,1fr)_300px]">
        <article aria-label={title} className="min-w-0">
          <div className="max-w-[46rem]">
            {words > 0 ? <RichText html={data.content} /> : <EmptyPreviewNote singular="blog" />}
            <div className="mt-14 border-t border-[#0F2A24]/10 pt-8">
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A24] transition-colors hover:text-[#2F7A55]">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Back to All Blogs
              </Link>
            </div>
          </div>
        </article>
        <LatestBlogs articles={getLatestArticles(data.slug)} />
      </div>
    </>
  );
}
