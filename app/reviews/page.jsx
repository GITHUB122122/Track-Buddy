import ReviewsHero from "@/components/reviews/ReviewsHero";
import ReviewGrid from "@/components/reviews/ReviewGrid";
import ContactCTA from "@/components/contact/ContactCTA";
import { getReviews, reviewsPage } from "@/data/reviews";

export const metadata = {
  title: "Customer Reviews | Tripophile",
  description: "Read what travelers say about their mountain journeys with Tripophile.",
};

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <>
      <ReviewsHero content={reviewsPage.hero} />
      <ReviewGrid content={reviewsPage.list} reviews={reviews} />
      <ContactCTA content={reviewsPage.cta} />
    </>
  );
}
