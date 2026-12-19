import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Packages" });

export default async function AdminPackagesPage() {
  await requireAdmin();
  return <ContentListPage typeKey="packages" />;
}
