import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Destination" });

export default async function AddNewDestinationPage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="destinations" />;
}
