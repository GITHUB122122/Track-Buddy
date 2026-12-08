import { ArrowRight } from "lucide-react";
import { destinationIcons as icons } from "@/components/destinations/icons";
import Button from "@/components/ui/Button";
import DestinationHeading from "@/components/destinations/DestinationHeading";

export default function WhyTrackBuddy({ content }) {
  const headingId = `${content.id ?? "features"}-heading`;

  return (
    <section aria-labelledby={headingId} className="pt-12 pb-16 lg:pt-14 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-[28px] border border-[#0F2A24]/8 bg-[#0F2A24]/[0.04] px-5 py-12 sm:px-10 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-5xl text-center">
            <p className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-[#2F7A55] uppercase">
              <span className="h-px w-8 bg-[#2F7A55]" />
              {content.eyebrow}
              <span className="h-px w-8 bg-[#2F7A55]" />
            </p>
            <DestinationHeading id={headingId} title={content.title} subtitle={content.description} className="mt-4" />
            <Button type="button" variant="dark" size="md" className="mt-7">
              {content.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {content.features.map((feature) => {
              const Icon = icons[feature.icon];
              return (
                <li
                  key={feature.title}
                  className="flex flex-col items-center rounded-2xl border border-[#0F2A24]/8 bg-white px-4 py-6 text-center transition-shadow duration-[250ms] hover:shadow-[0_14px_30px_-20px_rgba(15,42,36,0.45)]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0F2A24] text-[#F2B441]">
                    {Icon && <Icon aria-hidden="true" strokeWidth={1.7} className="h-6 w-6" />}
                  </span>
                  <h3 className="mt-4 text-[15px] leading-snug font-bold text-[#0F2A24]">{feature.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#0F2A24]/65">{feature.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
