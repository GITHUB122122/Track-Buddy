import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactCTA({ content }) {
  return (
    <section aria-labelledby="contact-cta-heading" className="pt-4 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#0F2A24] px-6 py-12 text-center sm:px-10 lg:py-14">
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
              id="contact-cta-heading"
              className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance text-[#F7F9F6] sm:text-4xl lg:text-5xl"
            >
              {content.heading} <em className="font-normal italic text-[#F2B441]">{content.accent}</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F7F9F6]/70 sm:text-lg">{content.description}</p>
            <Button href={content.href} size="lg" className="mt-7">
              {content.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
