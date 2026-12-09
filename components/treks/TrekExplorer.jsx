import TrekHeading from "@/components/treks/TrekHeading";
import TrekGrid from "@/components/treks/TrekGrid";

/**
 * Trek discovery section: heading (server rendered) plus the interactive filters and grid.
 * section: { id, eyebrow, title, subtitle, allLabel, categories, durations, priceSort, emptyState, note }
 */
export default function TrekExplorer({ section, treks }) {
  const headingId = `${section.id}-heading`;

  return (
    <section id={section.id} aria-labelledby={headingId} className="scroll-mt-24 pt-12 pb-14 lg:pt-16 lg:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <TrekHeading id={headingId} eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <TrekGrid
          treks={treks}
          categories={section.categories}
          allLabel={section.allLabel ?? "All Treks"}
          durations={section.durations ?? []}
          priceSort={section.priceSort ?? false}
          emptyState={section.emptyState ?? "No treks match your search."}
          note={section.note}
          resultsId={`${section.id}-results`}
        />
      </div>
    </section>
  );
}
