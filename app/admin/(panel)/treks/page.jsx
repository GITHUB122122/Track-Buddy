import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Treks" });

export default async function AdminTreksPage() {
  await requireAdmin();
  return <ContentListPage typeKey="treks" />;
}
