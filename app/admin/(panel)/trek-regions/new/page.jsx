import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Trek Region" });

export default async function AddNewTrekRegionPage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="trekRegions" />;
}
