import { Info } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";

/**
 * Portrait season cards on a dark band.
 * content: { id, title, subtitle, note, items: [{ id, name, months, text, note?, image, imageAlt }] }
 */
export default function SeasonExplorer({ content }) {
  const headingId = `${content.id ?? "seasons"}-heading`;

  return (
    <section aria-labelledby={headingId} className="bg-[#0F2A24] py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} dark />

        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {content.items.map((season) => (
            <li key={season.id ?? season.name}>
              <article className="group relative aspect-[3/5] overflow-hidden rounded-2xl bg-[#0B1412] ring-1 ring-white/10 transition-transform duration-[250ms] ease-out hover:-translate-y-1 sm:aspect-[4/5] lg:aspect-[3/4]">
                <SafeImage
                  src={season.image}
                  alt={season.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/95 via-[#0B1412]/45 to-[#0B1412]/10" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#F2B441] sm:text-sm">{season.months}</p>
                  <h3 className="mt-1 text-2xl leading-tight font-bold text-white sm:text-[28px]">{season.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/80 sm:text-[13px]">{season.text}</p>
                  {season.note && (
                    <p className="mt-3 flex gap-1.5 border-t border-white/15 pt-2.5 text-[11px] leading-snug text-white/70 sm:text-xs">
                      <Info aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0 text-[#F2B441]" />
                      {season.note}
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        {content.note && <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-relaxed text-white/60">{content.note}</p>}
      </div>
    </section>
  );
}
