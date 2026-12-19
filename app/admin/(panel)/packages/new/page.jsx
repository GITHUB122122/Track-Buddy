import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Package" });

export default async function AddNewPackagePage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="packages" />;
}
