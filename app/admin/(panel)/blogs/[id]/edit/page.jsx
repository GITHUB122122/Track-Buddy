import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Edit Blog" });

export default async function EditBlogPage({ params }) {
  await requireAdmin();
  const { id } = await params;
  return <ContentEditorPage key={id} typeKey="blogs" id={decodeURIComponent(id)} />;
}
