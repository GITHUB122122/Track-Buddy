import DestinationHeading from "@/components/destinations/DestinationHeading";
import PackageCarousel from "@/components/destinations/PackageCarousel";

export default function PackageSection({ section }) {
  if (!section) return null;
  const headingId = `${section.id}-heading`;
  const label = `${section.title.lead}${section.title.highlight}${section.title.tail}`;

  return (
    <section id={section.id} aria-labelledby={headingId} className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={section.title} subtitle={section.subtitle} />
        <PackageCarousel packages={section.packages} label={label} />
      </div>
    </section>
  );
}
