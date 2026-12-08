import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

// Buttons render as links once an href is set in data/about.js; until then they are plain buttons.
function CtaButton({ action, ...props }) {
  return action.href ? <Button href={action.href} {...props} /> : <Button type="button" {...props} />;
}

export default function AboutCTA({ content }) {
  return (
    <section aria-labelledby="about-cta-heading" className="pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0F2A24] px-6 py-12 text-center sm:px-10 lg:py-16">
          {/* Contour-line texture, as on the homepage */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 -right-40 h-[620px] w-[620px] text-white/[0.05]"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
          >
            {[20, 35, 50, 65, 80, 95].map((r) => (
              <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.6" />
            ))}
          </svg>

          <div className="relative mx-auto max-w-2xl">
            <h2
              id="about-cta-heading"
              className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance text-[#F7F9F6] sm:text-4xl lg:text-5xl"
            >
              {content.heading} <em className="font-normal italic text-[#F2B441]">{content.accent}</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F7F9F6]/70 sm:text-lg">{content.description}</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <CtaButton action={content.primary} size="lg">
                {content.primary.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </CtaButton>
              <CtaButton action={content.secondary} variant="outline" size="lg">
                {content.secondary.label}
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
