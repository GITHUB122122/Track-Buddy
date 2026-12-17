import Link from "next/link";
import { Clock, Star } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";
import { formatDuration, formatINR, getDiscount, hasPrice } from "@/utils/formatters";

export default function PackageCard({ pkg }) {
  const discount = getDiscount(pkg.price, pkg.originalPrice);
  const hasRating = pkg.rating != null && pkg.reviewCount != null;

  return (
    <article className="group relative flex h-[410px] flex-col overflow-hidden rounded-2xl bg-[#0F2A24] shadow-[0_10px_28px_-18px_rgba(15,42,36,0.55)] transition-[transform,box-shadow] duration-[250ms] ease-out hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(15,42,36,0.65)]">
      <div className="relative h-[68%] shrink-0 overflow-hidden">
        <SafeImage
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0F2A24] via-[#0F2A24]/55 to-transparent" />
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-[#F2B441] px-3 py-1 text-xs font-bold text-[#0F2A24] shadow-md">
            {discount}% off
          </span>
        )}
      </div>

      <div className="relative -mt-12 flex flex-1 flex-col justify-end px-5 pb-5">
        <h3 className="line-clamp-2 text-base leading-snug font-bold text-white">{pkg.title}</h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-white/70">
          <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B441]" />
          {formatDuration(pkg.days, pkg.nights)}
        </p>

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-white/10 pt-3">
          <div>
            <p className="text-[11px] font-medium text-white/55">{hasPrice(pkg.price) ? (pkg.priceIndicative ? "Indicative price from" : "Starting from") : "Pricing"}</p>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className={`font-bold text-white ${hasPrice(pkg.price) ? "text-[17px]" : "text-[15px]"}`}>{formatINR(pkg.price)}</span>
              {discount > 0 && (
                <s className="text-[13px] text-white/45">
                  <span className="sr-only">Original price </span>
                  {formatINR(pkg.originalPrice)}
                </s>
              )}
            </p>
          </div>
          {hasRating && (
            <p className="flex items-center gap-1 text-[13px] font-semibold text-white">
              <Star aria-hidden="true" className="h-4 w-4 fill-[#F2B441] text-[#F2B441]" />
              {pkg.rating}
              <span className="font-normal text-white/60">({pkg.reviewCount})</span>
            </p>
          )}
        </div>
      </div>

      {/* Cards built from treks link to the trek's page; the whole card is the click target. */}
      {pkg.href && (
        <Link
          href={pkg.href}
          aria-label={`View ${pkg.title}`}
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
        />
      )}
    </article>
  );
}
