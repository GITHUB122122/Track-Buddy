import SafeImage from "@/components/destinations/SafeImage";
import motion from "@/components/reviews/reviewsMotion.module.css";

/** Reviews hero: all text sits directly over the photograph. */
export default function ReviewsHero({ content }) {
  const reveal = "animate-fade-up motion-reduce:animate-none";

  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#0F2A24] md:min-h-[420px] lg:min-h-[530px]">
      <div className={`absolute inset-0 ${motion.backdrop}`}>
        <SafeImage src={content.image} alt={content.imageAlt} fill preload sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0F2A24]/70 to-[#0F2A24]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/70 via-transparent to-[#0B1412]/45" />

      {/* Top padding clears the fixed global header */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-14 sm:px-8 lg:pt-32 lg:pb-16">
        <div className="max-w-5xl">
          <p
            className={`${reveal} inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md [animation-delay:150ms]`}
          >
            {content.label}
          </p>
          <h1 className="mt-5 font-display text-[2.375rem] leading-[1.04] font-bold tracking-tight text-white md:text-[3.5rem] lg:text-[4.75rem]">
            <span className={`${reveal} block [animation-delay:270ms]`}>{content.heading}</span>
            <em className={`${reveal} block font-normal italic text-[#F2B441] [animation-delay:390ms]`}>{content.accent}</em>
          </h1>
          <p className={`${reveal} mt-5 max-w-xl text-base leading-relaxed text-white/80 [animation-delay:510ms] sm:text-lg`}>
            {content.description}
          </p>
        </div>
      </div>
    </section>
  );
}
