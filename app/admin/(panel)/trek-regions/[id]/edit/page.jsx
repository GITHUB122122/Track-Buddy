import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Edit Trek Region" });

export default async function EditTrekRegionPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  return <ContentEditorPage key={id} typeKey="trekRegions" id={decodeURIComponent(id)} />;
}
