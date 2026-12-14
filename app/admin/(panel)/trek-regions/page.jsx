import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Trek Regions" });

export default async function AdminTrekRegionsPage() {
  await requireAdmin();
  return <ContentListPage typeKey="trekRegions" />;
}
