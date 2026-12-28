import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import PageHero from "@/components/content/PageHero";
import DestinationHero from "@/components/destinations/DestinationHero";
import { sectionRegistry } from "@/components/destinations/sectionRegistry";
import { formatINR } from "@/utils/formatters";

/**
 * Shared destination page template. Everything destination specific (hero slides, section
 * order, headings, packages, images) comes from the `destination` config object, built by
 * lib/content/destinationView.js for both the website and the admin preview.
 * enquiryForm: the Contact page form content for the enquiry section (built-in content by default).
 */
export default function DestinationPage({ destination, enquiryForm }) {
  const { hero, simpleHero, sections = [], settings = {} } = destination;

  return (
    <>
      {hero?.slides?.length > 0 && (
        <DestinationHero
          slides={hero.slides}
          heading={hero.heading ?? `Explore ${destination.name}`}
          label={hero.label ?? `Featured ${destination.name} journeys`}
          intervalMs={settings.heroIntervalMs}
          ctaHref="#enquiry"
        />
      )}
      {!hero && simpleHero && (
        <PageHero image={simpleHero.image} eyebrow={simpleHero.eyebrow} title={simpleHero.title} accent={simpleHero.accent} description={simpleHero.description}>
          {simpleHero.price > 0 ? (
            <p className="mt-6 flex flex-wrap items-baseline gap-x-3 text-white">
              <span className="text-sm font-medium text-white/80">{simpleHero.priceIndicative ? "Indicative price from" : "Starting from"}</span>
              <span className="text-[28px] leading-none font-bold text-[#F2B441] sm:text-[34px]">{formatINR(simpleHero.price)}</span>
            </p>
          ) : (
            <p className="mt-6 text-xl font-bold text-[#F2B441] sm:text-2xl">{formatINR(null)}</p>
          )}
          <Button href="#enquiry" size="md" className="mt-7">
            {simpleHero.cta}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </PageHero>
      )}

      {sections.map((section, index) => {
        const render = sectionRegistry[section.type];
        if (!render) {
          if (process.env.NODE_ENV !== "production") {
            console.warn(`DestinationPage: no component registered for section type "${section.type}".`);
          }
          return null;
        }
        return <Fragment key={section.id ?? `${section.type}-${index}`}>{render(section, { enquiryForm })}</Fragment>;
      })}
    </>
  );
}
