import EnquiriesManager from "@/app/admin/_components/managers/EnquiriesManager";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Enquiries" });

export default async function AdminEnquiriesPage() {
  await requireAdmin();
  return <EnquiriesManager />;
}
