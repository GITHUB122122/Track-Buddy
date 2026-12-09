import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";

export default function BlogArticle({ article }) {
  return (
    <article aria-label={article.title} className="min-w-0">
      <div className="max-w-[46rem]">
        <div className="space-y-5 text-[1.0625rem] leading-[1.8] text-[#0F2A24]/85 sm:text-lg">
          {article.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {article.articleSections.map((section) => (
          <section key={section.heading} className="mt-12 lg:mt-14">
            <h2 className="font-display text-[1.625rem] leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-[1.875rem] lg:text-[2rem]">
              {section.heading}
            </h2>
            <div className="mt-5 space-y-5 text-base leading-[1.8] text-[#0F2A24]/75 sm:text-[1.0625rem]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {section.image && (
              <figure className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[20px]">
                <SafeImage
                  src={section.image}
                  alt={section.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 736px, 100vw"
                  className="object-cover"
                />
              </figure>
            )}
          </section>
        ))}

        <div className="mt-14 border-t border-[#0F2A24]/10 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A24] transition-colors hover:text-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B441]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to All Blogs
          </Link>
        </div>
      </div>
    </article>
  );
}
