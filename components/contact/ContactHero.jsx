import SafeImage from "@/components/destinations/SafeImage";

export default function ContactHero({ content }) {
  return (
    <section className="relative flex min-h-[320px] items-center overflow-hidden bg-[#0F2A24] md:min-h-[340px] lg:min-h-[400px]">
      <SafeImage src={content.image} alt={content.imageAlt} fill preload sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1412]/80 via-[#0F2A24]/75 to-[#0F2A24]/90" />

      {/* Top padding clears the fixed global header */}
      <div className="relative mx-auto w-full max-w-4xl px-5 pt-24 pb-10 text-center sm:px-8 lg:pt-28 lg:pb-12">
        <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md">
          {content.label}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.875rem]">
          {content.heading} <em className="font-normal italic text-[#F2B441]">{content.accent}</em>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{content.description}</p>
      </div>
    </section>
  );
}
