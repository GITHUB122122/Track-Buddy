import ReviewsHero from "@/components/reviews/ReviewsHero";
import ReviewGrid from "@/components/reviews/ReviewGrid";
import ContactCTA from "@/components/contact/ContactCTA";
import { connection } from "next/server";
import { reviewsPage } from "@/data/reviews";
import { seoMetadata } from "@/lib/content/seo";
import { getApprovedReviews } from "@/lib/content/public";

export const metadata = seoMetadata({
  title: "Customer Reviews | Tripophile",
  description: "Read what travelers say about their mountain journeys with Tripophile.",
}, { path: "/reviews" });

export default async function ReviewsPage() {
  await connection();
  const reviews = await getApprovedReviews(); // approved in the admin

  return (
    <>
      <ReviewsHero content={reviewsPage.hero} />
      <ReviewGrid content={reviewsPage.list} reviews={reviews} />
      <ContactCTA content={reviewsPage.cta} />
    </>
  );
}
