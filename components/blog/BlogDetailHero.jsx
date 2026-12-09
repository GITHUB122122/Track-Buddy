import { CalendarDays, Clock } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";
import motion from "@/components/blog/heroMotion.module.css";
import { formatPublicationDate } from "@/data/blog";

/**
 * Article hero: category, title and metadata sit directly over the cover image.
 * The H1 reads as the full title; headingLead and headingAccent come from the article data.
 */
export default function BlogDetailHero({ article }) {
  const date = formatPublicationDate(article.publicationDate);
  const hasSplit = article.headingLead && article.headingAccent;

  return (
    <section className="relative flex min-h-[400px] items-end overflow-hidden bg-[#0F2A24] md:min-h-[440px] lg:min-h-[490px]">
      <div className={`absolute inset-0 ${motion.backdrop}`}>
        <SafeImage src={article.coverImage} alt={article.imageAlt} fill preload sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0F2A24]/65 to-[#0F2A24]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/85 via-[#0B1412]/20 to-[#0B1412]/50" />

      {/* Top padding clears the fixed global header; long titles simply make the hero taller */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-12 sm:px-8 lg:pt-36 lg:pb-16">
        <div className="max-w-4xl">
          <p
            className={`inline-flex items-center rounded-full bg-[#F2B441] px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-[#0F2A24] uppercase ${motion.reveal} ${motion.step1}`}
          >
            {article.category}
          </p>
          <h1 className="mt-5 font-display text-[2.25rem] leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
            {hasSplit ? (
              <>
                <span className={`block ${motion.reveal} ${motion.step2}`}>{article.headingLead}</span>{" "}
                <em className={`block font-normal italic text-[#F2B441] ${motion.reveal} ${motion.step3}`}>
                  {article.headingAccent}
                </em>
              </>
            ) : (
              <span className={`block ${motion.reveal} ${motion.step2}`}>{article.title}</span>
            )}
          </h1>
          <div
            className={`mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/80 ${motion.reveal} ${motion.step4}`}
          >
            {date && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#F2B441]" />
                <time dateTime={article.publicationDate}>{date}</time>
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <Clock aria-hidden="true" className="h-4 w-4 text-[#F2B441]" />
              {article.readingTime}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
