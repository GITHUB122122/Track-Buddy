import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import DashboardOverview from "@/app/admin/_components/DashboardOverview";

export const metadata = adminMetadata({ title: { absolute: "Dashboard | Tripophile Admin" } });

export default async function AdminDashboard() {
  await requireAdmin();
  return <DashboardOverview />;
}
