import { Fragment } from "react";
import TrekHero from "@/components/treks/TrekHero";
import { TrekFilterProvider } from "@/components/treks/TrekFilterContext";
import { trekSectionRegistry } from "@/components/treks/sectionRegistry";

/**
 * Shared regional trekking page template. Everything region specific (hero, treks, section order,
 * headings, images, FAQs) comes from the `region` config object.
 */
export default function TrekRegionPage({ region }) {
  const { hero, sections = [] } = region;

  return (
    <TrekFilterProvider>
      {hero && <TrekHero hero={hero} />}

      {sections.map((section, index) => {
        const render = trekSectionRegistry[section.type];
        if (!render) {
          if (process.env.NODE_ENV !== "production") {
            console.warn(`TrekRegionPage: no component registered for section type "${section.type}".`);
          }
          return null;
        }
        return <Fragment key={section.id ?? `${section.type}-${index}`}>{render(section, region)}</Fragment>;
      })}
    </TrekFilterProvider>
  );
}
