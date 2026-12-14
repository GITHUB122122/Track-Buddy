import CustomersManager from "@/app/admin/_components/managers/CustomersManager";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Customers" });

export default async function AdminCustomersPage() {
  await requireAdmin();
  return <CustomersManager />;
}
