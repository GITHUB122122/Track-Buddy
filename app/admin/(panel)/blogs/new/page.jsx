import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Blog" });

export default async function AddNewBlogPage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="blogs" />;
}
