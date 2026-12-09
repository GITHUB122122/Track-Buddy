import MediaManager from "@/app/admin/_components/managers/MediaManager";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Media Library" });

export default async function AdminMediaPage() {
  await requireAdmin();
  return <MediaManager />;
}
