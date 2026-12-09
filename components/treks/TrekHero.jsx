import { ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import motion from "@/components/treks/trekMotion.module.css";

/**
 * Regional trekking hero. All text sits directly over the photograph.
 * hero: { label, heading, accent, description, cta, target, image, imageAlt }
 */
export default function TrekHero({ hero }) {
  return (
    <section className="relative flex min-h-[400px] items-center overflow-hidden bg-[#0F2A24] md:min-h-[470px] lg:min-h-[550px]">
      <div className={`absolute inset-0 ${motion.backdrop}`}>
        <SafeImage src={hero.image} alt={hero.imageAlt} fill preload sizes="100vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0F2A24]/65 to-[#0F2A24]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/75 via-transparent to-[#0B1412]/45" />

      {/* Top padding clears the fixed global header; the hero grows if the content needs more room */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-12 sm:px-8 lg:pt-28 lg:pb-12">
        <p className="animate-fade-up motion-reduce:animate-none inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md [animation-delay:100ms]">
          {hero.label}
        </p>
        <h1 className="mt-5 font-display text-[2.25rem] leading-[1.03] font-bold tracking-tight text-white md:text-[3.5rem] lg:text-[5rem] xl:text-[5.5rem]">
          <span className="animate-fade-up motion-reduce:animate-none block [animation-delay:220ms]">{hero.heading}</span>
          <em className="animate-fade-up motion-reduce:animate-none block font-normal italic text-[#F2B441] [animation-delay:340ms]">{hero.accent}</em>
        </h1>
        <p className="animate-fade-up motion-reduce:animate-none mt-5 max-w-xl text-base leading-relaxed text-white/80 [animation-delay:480ms] sm:text-lg">
          {hero.description}
        </p>
        <div className="animate-fade-up motion-reduce:animate-none mt-7 [animation-delay:600ms]">
          <Button href={`#${hero.target}`} size="lg">
            {hero.cta}
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
