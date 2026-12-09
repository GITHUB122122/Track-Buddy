import ReviewsManager from "@/app/admin/_components/managers/ReviewsManager";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Reviews" });

export default async function AdminReviewsPage() {
  await requireAdmin();
  return <ReviewsManager />;
}
