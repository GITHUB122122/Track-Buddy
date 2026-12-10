import AdminShell from "@/app/admin/_components/AdminShell";
import AdminFooter from "@/app/admin/_components/AdminFooter";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import { loadAdminData } from "@/lib/content/admin";
import "../admin.css";

export const metadata = adminMetadata({
  title: { default: "Dashboard | Tripophile Admin", template: "%s | Tripophile Admin" },
  robots: { index: false, follow: false },
});

export default async function AdminLayout({ children }) {
  const admin = await requireAdmin();
  const data = await loadAdminData(); // only after the admin check above
  return (
    <AdminShell admin={admin} initialData={data} footer={<AdminFooter />}>
      {children}
    </AdminShell>
  );
}
