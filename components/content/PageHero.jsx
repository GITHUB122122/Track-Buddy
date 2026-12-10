import SafeImage from "@/components/destinations/SafeImage";

/**
 * Full width photo hero with an eyebrow, a heading with an optional golden italic accent, a
 * description and actions. Used by trek pages and by destinations without a price pair.
 */
export default function PageHero({ image, eyebrow, title, accent, description, children }) {
  const index = accent ? title.lastIndexOf(accent) : -1;
  const hasAccent = accent && index > -1;
  return (
    <section className="relative overflow-hidden bg-[#0F2A24]">
      <SafeImage src={image?.url} alt={image?.alt || ""} fill sizes="100vw" preload className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0B1412]/55 to-[#0B1412]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/70 via-transparent to-[#0B1412]/45" />
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-5 pt-28 pb-20 sm:px-8 md:min-h-[580px] lg:pt-32">
        <div className="max-w-4xl">
          {eyebrow && <p className="text-sm font-semibold tracking-wide text-[#F2B441]">{eyebrow}</p>}
          <h1 className="mt-3 font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance text-white sm:text-6xl md:text-7xl">
            {hasAccent ? (
              <>
                {title.slice(0, index)}
                <em className="font-normal italic text-[#F2B441]">{accent}</em>
                {title.slice(index + accent.length)}
              </>
            ) : (
              title
            )}
          </h1>
          {typeof description === "string" && description.trim() && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
