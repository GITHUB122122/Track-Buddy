import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Departures" });

export default async function AdminDeparturesPage() {
  await requireAdmin();
  return <ContentListPage typeKey="departures" />;
}
