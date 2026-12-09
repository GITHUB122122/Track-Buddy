import TrekHeading from "@/components/treks/TrekHeading";
import TrekCategoryCards from "@/components/treks/TrekCategoryCards";

/**
 * "Choose your kind of trail" section: heading (server rendered) plus clickable photo cards.
 * content: { id, target, title, subtitle, items: [{ id, category, title, text, image, imageAlt }] }
 */
export default function TrekCategories({ content }) {
  const headingId = `${content.id}-heading`;

  return (
    <section id={content.id} aria-labelledby={headingId} className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <TrekHeading id={headingId} title={content.title} subtitle={content.subtitle} />
        <TrekCategoryCards items={content.items} target={content.target} />
      </div>
    </section>
  );
}
