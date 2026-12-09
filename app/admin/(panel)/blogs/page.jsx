import ContentListPage from "@/app/admin/_components/content/ContentListPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Blogs" });

export default async function AdminBlogsPage() {
  await requireAdmin();
  return <ContentListPage typeKey="blogs" />;
}
