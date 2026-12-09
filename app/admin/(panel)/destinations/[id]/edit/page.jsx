import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Edit Destination" });

export default async function EditDestinationPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  return <ContentEditorPage key={id} typeKey="destinations" id={decodeURIComponent(id)} />;
}
