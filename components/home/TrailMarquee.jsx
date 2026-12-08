import { Sparkle } from "lucide-react";
import { trailNames } from "@/data/site";

export default function TrailMarquee() {
  const items = [...trailNames, ...trailNames];

  return (
    <section aria-label="Popular trails" className="overflow-hidden pt-16 pb-6 sm:pt-20">
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((name, i) => (
          <span key={`${name}-${i}`} className="flex items-center gap-10" aria-hidden={i >= trailNames.length}>
            <span className="font-display text-3xl whitespace-nowrap text-[#0F2A24]/25 italic transition-colors hover:text-[#0F2A24] sm:text-5xl">
              {name}
            </span>
            <Sparkle className="h-5 w-5 shrink-0 fill-[#F2B441] text-[#F2B441]" />
          </span>
        ))}
      </div>
    </section>
  );
}
