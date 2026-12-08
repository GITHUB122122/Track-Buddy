import { Fragment } from "react";
import DestinationHero from "@/components/destinations/DestinationHero";
import { sectionRegistry } from "@/components/destinations/sectionRegistry";

/**
 * Shared destination page template. Everything destination specific (hero slides, section
 * order, headings, packages, images) comes from the `destination` config object.
 */
export default function DestinationPage({ destination }) {
  const { hero, sections = [], settings = {} } = destination;

  return (
    <>
      {hero?.slides?.length > 0 && (
        <DestinationHero
          slides={hero.slides}
          heading={hero.heading ?? `Explore ${destination.name}`}
          label={hero.label ?? `Featured ${destination.name} journeys`}
          intervalMs={settings.heroIntervalMs}
        />
      )}

      {sections.map((section, index) => {
        const render = sectionRegistry[section.type];
        if (!render) {
          if (process.env.NODE_ENV !== "production") {
            console.warn(`DestinationPage: no component registered for section type "${section.type}".`);
          }
          return null;
        }
        return <Fragment key={section.id ?? `${section.type}-${index}`}>{render(section)}</Fragment>;
      })}
    </>
  );
}
