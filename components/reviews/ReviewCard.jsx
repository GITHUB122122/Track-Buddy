import { Quote, Star } from "lucide-react";
import ReviewText from "@/components/reviews/ReviewText";

const initialsOf = (name) =>
  name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

/** One review. Rating, trip and date are shown only when the review has them. */
export default function ReviewCard({ review }) {
  const rating = review.rating != null ? Math.round(review.rating) : null;

  return (
    <figure className="flex h-full flex-col rounded-[20px] border border-[#0F2A24]/10 bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-36px_rgba(15,42,36,0.5)] sm:p-7">
      <div className="flex items-center justify-between gap-4">
        {rating != null ? (
          <p className="flex gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                aria-hidden="true"
                className={`h-4 w-4 ${i < rating ? "fill-[#F2B441] text-[#F2B441]" : "text-[#0F2A24]/20"}`}
              />
            ))}
          </p>
        ) : (
          <span />
        )}
        <Quote aria-hidden="true" className="h-7 w-7 fill-[#F2B441]/25 text-[#F2B441]" />
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <ReviewText text={review.text} />
      </div>

      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-[#0F2A24]/8 pt-5">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F2B441] text-sm font-semibold text-[#0F2A24]"
        >
          {initialsOf(review.author)}
        </span>
        <span className="min-w-0">
          <span className="block font-semibold text-[#0F2A24]">{review.author}</span>
          {(review.trip || review.date) && (
            <span className="block text-sm text-[#0F2A24]/55">
              {review.trip}
              {review.trip && review.date && <span aria-hidden="true"> · </span>}
              {review.date && <time dateTime={review.date}>{formatDate(review.date)}</time>}
            </span>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
