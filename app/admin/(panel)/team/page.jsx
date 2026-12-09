import TeamManager from "@/app/admin/_components/managers/TeamManager";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Trek Leaders" });

export default async function AdminTeamPage() {
  await requireAdmin();
  return <TeamManager />;
}
