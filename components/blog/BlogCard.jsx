import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";
import Button from "@/components/ui/Button";
import { formatPublicationDate } from "@/data/blog";

export default function BlogCard({ article }) {
  const href = `/blog/${article.slug}`;
  const date = formatPublicationDate(article.publicationDate);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#0F2A24]/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(15,42,36,0.5)]">
      {/* Image duplicates the title link, so it is hidden from keyboard and screen readers */}
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden">
        <SafeImage
          src={article.coverImage}
          alt=""
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-[#0F2A24] uppercase backdrop-blur">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#0F2A24]/55">
          {date && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
              <time dateTime={article.publicationDate}>{date}</time>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            {article.readingTime}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl leading-snug font-bold tracking-tight text-[#0F2A24] sm:text-[1.375rem]">
          <Link href={href} className="transition-colors hover:text-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#0F2A24]/65">{article.excerpt}</p>

        <div className="mt-auto pt-6">
          <Button href={href} variant="cta" size="sm" aria-label={`Read article: ${article.title}`}>
            Read Article
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
