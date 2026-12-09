import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Destinations" });

export default async function AdminDestinationsPage() {
  await requireAdmin();
  return <ContentListPage typeKey="destinations" />;
}
