import PageHeader from "@/app/admin/_components/PageHeader";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import SettingsForm from "@/app/admin/_components/SettingsForm";

export const metadata = adminMetadata({ title: "Settings" });

export default async function AdminSettingsPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Settings" description="Company information, contact details, social links and website configuration." />
      <SettingsForm />
    </>
  );
}
