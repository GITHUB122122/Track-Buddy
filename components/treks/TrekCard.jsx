import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import { formatDuration, formatINR, getDiscount, hasPrice } from "@/utils/formatters";

/**
 * Trek package card in the same dark green style as the destination package cards.
 * `categoryLabel` is the display name of the trek's first category.
 * The whole card opens the trek page (`trek.detailHref`); a trek without detail content has no page
 * yet, so its card is not a link and View Details is shown as unavailable.
 */
export default function TrekCard({ trek, categoryLabel }) {
  const discount = getDiscount(trek.price, trek.originalPrice);

  return (
    <article
      data-placeholder={trek.isPlaceholder ? "true" : undefined}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#0F2A24] shadow-[0_10px_28px_-18px_rgba(15,42,36,0.55)] transition-[transform,box-shadow] duration-[250ms] ease-out hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(15,42,36,0.65)]"
    >
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden">
        <SafeImage
          src={trek.image}
          alt={trek.imageAlt}
          fill
          sizes="(min-width: 1280px) 290px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0F2A24] to-transparent" />
        {categoryLabel && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#0F2A24] uppercase backdrop-blur">
            {categoryLabel}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 right-3 rounded-full bg-[#F2B441] px-3 py-1 text-xs font-bold text-[#0F2A24] shadow-md">
            {discount}% off
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-5 pt-1 pb-5">
        <h3 className="text-lg leading-snug font-bold text-white">{trek.title}</h3>
        {trek.description && <p className="mt-2 text-[13px] leading-relaxed text-white/65">{trek.description}</p>}
        <p className="mt-3 flex items-center gap-1.5 text-[13px] text-white/75">
          <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B441]" />
          {trek.days && trek.nights != null ? formatDuration(trek.days, trek.nights) : trek.duration}
        </p>
        {trek.nextDeparture && (
          <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-white/75">
            <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B441]" />
            Next departure {trek.nextDeparture.date}
            {trek.nextDeparture.availability === "Filling Fast" && <span className="font-semibold text-[#F2B441]">· Filling fast</span>}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="border-t border-white/10 pt-3">
            <p className="text-[11px] font-medium text-white/55">{hasPrice(trek.price) ? (trek.priceIndicative ? "Indicative price from" : "Starting from") : "Pricing"}</p>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className={`font-bold text-[#F2B441] ${hasPrice(trek.price) ? "text-[19px]" : "text-[16px]"}`}>{formatINR(trek.price)}</span>
              {discount > 0 && (
                <s className="text-[13px] text-white/45">
                  <span className="sr-only">Original price </span>
                  {formatINR(trek.originalPrice)}
                </s>
              )}
            </p>
          </div>

          <div className="mt-4">
            {trek.detailHref ? (
              <Button href={trek.detailHref} size="sm" className="z-20 w-full" aria-label={`View Details: ${trek.title}`}>
                View Details
              </Button>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white/55"
              >
                View Details
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase">Soon</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Click target for the rest of the card. View Details sits above it and is the one link for
          keyboard and screen reader users, so each card is a single tab stop. */}
      {trek.detailHref && <Link href={trek.detailHref} aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-10 cursor-pointer rounded-2xl" />}
    </article>
  );
}
