import SafeImage from "@/components/destinations/SafeImage";

export default function AboutHero({ content }) {
  return (
    <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#0F2A24] md:min-h-[420px] lg:min-h-[500px]">
      <SafeImage src={content.image.src} alt={content.image.alt} fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0F2A24]/70 to-[#0F2A24]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/70 via-transparent to-[#0B1412]/45" />

      {/* Top padding clears the fixed global header */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-14 sm:px-8 lg:pt-32 lg:pb-16">
        <div className="max-w-4xl animate-fade-up">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md">
            {content.label}
          </p>
          <h1 className="mt-5 font-display text-[2.5rem] leading-[1.02] font-bold tracking-tight text-white md:text-[3.5rem] lg:text-[4.75rem]">
            {content.heading}
            <br />
            <em className="font-normal italic text-[#F2B441]">{content.accent}</em>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{content.description}</p>
        </div>
      </div>
    </section>
  );
}
