"use client";

import ReviewCard from "@/components/reviews/ReviewCard";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import { reviewsPage } from "@/data/reviews";

/** A single review rendered with the public review card, as on /reviews. */
export default function ReviewPreview({ data }) {
  const review = {
    id: data.id ?? "preview",
    author: data.author || "Anonymous",
    text: data.text || "",
    rating: data.rating ? Number(data.rating) : null,
    trip: data.trip || null,
    date: data.date || null,
  };
  return (
    <section aria-labelledby="reviews-preview-heading" className="bg-[#F7F9F6] pt-36 pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id="reviews-preview-heading" title={reviewsPage.list.title} />
        <div className="mx-auto mt-10 max-w-md">
          <ReviewCard review={review} />
        </div>
      </div>
    </section>
  );
}
