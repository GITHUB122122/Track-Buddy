import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";

/**
 * Photographic category grid.
 * content: { id, title, subtitle, items: [{ id, title, text, image, imageAlt }] }
 */
export default function ExperienceGrid({ content }) {
  const headingId = `${content.id ?? "experience-grid"}-heading`;

  return (
    <section aria-labelledby={headingId} className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {content.items.map((item) => (
            <li key={item.id ?? item.title}>
              <article className="group relative aspect-[2/3] overflow-hidden rounded-2xl bg-[#0F2A24] shadow-[0_10px_28px_-20px_rgba(15,42,36,0.55)] sm:aspect-[4/3] lg:aspect-square xl:aspect-[4/3]">
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/90 via-[#0B1412]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                  <h3 className="text-[15px] leading-snug font-bold text-white sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-[13px]">
                    {item.text}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
