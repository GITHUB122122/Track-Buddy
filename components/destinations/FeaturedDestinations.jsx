import { Clock } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";
import { formatDuration, formatINR, getDiscount } from "@/utils/formatters";

function Price({ pkg, light = false }) {
  const discount = getDiscount(pkg.price, pkg.originalPrice);
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      <span className={light ? "text-white/70" : "text-[#0F2A24]/55"}>From</span>
      <span className={`font-bold ${light ? "text-white" : "text-[#0F2A24]"}`}>{formatINR(pkg.price)}</span>
      {discount > 0 && (
        <s className={light ? "text-white/50" : "text-[#0F2A24]/40"}>
          <span className="sr-only">Original price </span>
          {formatINR(pkg.originalPrice)}
        </s>
      )}
    </span>
  );
}

function FeatureCard({ pkg, large = false, sizes }) {
  const discount = getDiscount(pkg.price, pkg.originalPrice);
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl bg-[#0F2A24] shadow-[0_14px_34px_-22px_rgba(15,42,36,0.6)]">
      <SafeImage
        src={pkg.image}
        alt={pkg.imageAlt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/90 via-[#0B1412]/30 to-transparent" />
      {discount > 0 && (
        <span className="absolute right-3 top-3 rounded-full bg-[#F2B441] px-3 py-1 text-xs font-bold text-[#0F2A24] shadow-md">
          {discount}% off
        </span>
      )}
      <div className={`absolute inset-x-0 bottom-0 ${large ? "p-5 sm:p-7" : "p-5"}`}>
        <h3
          className={`font-bold leading-tight text-white ${large ? "text-2xl sm:text-[28px]" : "text-lg sm:text-xl"}`}
        >
          {pkg.title}
        </h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] sm:text-sm">
          <span className="inline-flex items-center gap-1.5 text-white/75">
            <Clock aria-hidden="true" className="h-4 w-4 text-[#F2B441]" />
            {formatDuration(pkg.days, pkg.nights)}
          </span>
          <Price pkg={pkg} light />
        </p>
      </div>
    </article>
  );
}

function CompactCard({ pkg }) {
  return (
    <article className="group flex h-full items-center gap-4 rounded-2xl border border-[#0F2A24]/8 bg-white p-3 transition-shadow duration-[250ms] hover:shadow-[0_14px_30px_-20px_rgba(15,42,36,0.45)]">
      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#0F2A24]">
        <SafeImage
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="96px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="min-w-0">
        <h3 className="text-[15px] leading-snug font-bold text-[#0F2A24]">{pkg.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#0F2A24]/60">
          <Clock aria-hidden="true" className="h-3.5 w-3.5 text-[#2F7A55]" />
          {formatDuration(pkg.days, pkg.nights)}
        </p>
        <p className="mt-1 text-[13px]">
          <Price pkg={pkg} />
        </p>
      </div>
    </article>
  );
}

/**
 * Asymmetric editorial grid for a package list.
 * content: { id, title, subtitle, packages, featured: [primaryId, ...secondaryIds] }
 * The first featured id gets the large card, the next two stack beside it, and every other
 * package appears in the compact row below, so no package is dropped.
 */
export default function FeaturedDestinations({ content }) {
  const headingId = `${content.id ?? "featured-grid"}-heading`;
  const packages = content.packages ?? [];
  const byId = new Map(packages.map((p) => [p.id, p]));
  const featuredIds = (content.featured ?? []).filter((id) => byId.has(id));
  const orderedFeatured = featuredIds.length ? featuredIds : packages.slice(0, 3).map((p) => p.id);

  const primary = byId.get(orderedFeatured[0]);
  const secondary = orderedFeatured.slice(1, 3).map((id) => byId.get(id));
  const shown = new Set([primary?.id, ...secondary.map((p) => p.id)]);
  const rest = packages.filter((p) => !shown.has(p.id));

  if (!primary) return null;

  return (
    <section id={content.id} aria-labelledby={headingId} className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} />

        <div className="mt-8 grid gap-4 lg:h-[540px] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="h-[340px] sm:h-[420px] lg:h-full">
            <FeatureCard pkg={primary} large sizes="(min-width: 1280px) 710px, (min-width: 1024px) 58vw, 100vw" />
          </div>
          {secondary.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
              {secondary.map((pkg) => (
                <div key={pkg.id} className="h-[240px] sm:h-[260px] lg:h-full">
                  <FeatureCard pkg={pkg} sizes="(min-width: 1280px) 500px, (min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw" />
                </div>
              ))}
            </div>
          )}
        </div>

        {rest.length > 0 && (
          <ul className="mt-4 grid gap-4 lg:grid-cols-3">
            {rest.map((pkg) => (
              <li key={pkg.id}>
                <CompactCard pkg={pkg} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
