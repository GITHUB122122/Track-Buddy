import { ArrowRight, Users } from "lucide-react";
import AboutHeading from "@/components/about/AboutHeading";
import Button from "@/components/ui/Button";
import TeamCarousel from "@/components/support/TeamCarousel";

/** Team carousel, or a clean empty state when no profiles are listed. */
export default function TeamSection({ heading, team, emptyState }) {
  return (
    <section aria-labelledby="team-heading" className="pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AboutHeading id="team-heading" eyebrow={heading.eyebrow} title={heading.title} accent={heading.accent} />

        {team.length > 0 ? (
          <div className="mt-10">
            <TeamCarousel members={team} />
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-[#0F2A24]/20 bg-white px-6 py-12 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0F2A24] text-[#F2B441]">
              <Users aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className="mt-4 font-display text-xl font-semibold text-[#0F2A24]">{emptyState.title}</p>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-[#0F2A24]/65">{emptyState.text}</p>
            <Button href={emptyState.href} variant="dark" className="mt-6">
              {emptyState.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
