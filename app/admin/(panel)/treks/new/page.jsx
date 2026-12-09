import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Trek" });

export default async function AddNewTrekPage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="treks" />;
}
