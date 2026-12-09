import DestinationHeading from "@/components/destinations/DestinationHeading";
import ReviewCard from "@/components/reviews/ReviewCard";

/** All reviews in one collection: three per row on desktop, two on tablet, one on mobile. */
export default function ReviewGrid({ content, reviews }) {
  const headingId = `${content.id}-heading`;

  return (
    <section id={content.id} aria-labelledby={headingId} className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} />

        {reviews.length > 0 ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            {reviews.map((review) => (
              <li key={review.id}>
                <ReviewCard review={review} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 text-center text-base text-[#0F2A24]/65">{content.emptyState}</p>
        )}
      </div>
    </section>
  );
}
