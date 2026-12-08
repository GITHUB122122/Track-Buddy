import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import { splitAccent } from "@/utils/formatters";

export default function GroupTravelBanner({ content }) {
  const headingId = `${content.id ?? "group-banner"}-heading`;
  const parts = splitAccent(content.heading, content.accent);

  return (
    <section aria-labelledby={headingId} className="py-4 lg:py-6">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] shadow-[0_18px_40px_-24px_rgba(15,42,36,0.6)]">
          <SafeImage
            src={content.image}
            alt={content.imageAlt}
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0F2A24]/75 to-[#0F2A24]/25" />

          <div className="relative flex min-h-[200px] flex-col justify-center gap-6 px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between lg:min-h-[210px] lg:px-14">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#F2B441]">{content.eyebrow}</p>
              <h2
                id={headingId}
                className="mt-2 font-display text-[28px] leading-[1.05] font-bold tracking-tight text-balance text-[#F7F9F6] sm:text-4xl"
              >
                {parts ? (
                  <>
                    {parts.before}
                    <em className="font-normal italic text-[#F2B441]">{parts.accent}</em>
                    {parts.after}
                  </>
                ) : (
                  content.heading
                )}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75 sm:text-base">{content.description}</p>
            </div>
            <Button type="button" size="md" className="shrink-0 self-start md:self-center">
              {content.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
