import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Edit Package" });

export default async function EditPackagePage({ params }) {
  await requireAdmin();
  const { id } = await params;
  return <ContentEditorPage key={id} typeKey="packages" id={decodeURIComponent(id)} />;
}
