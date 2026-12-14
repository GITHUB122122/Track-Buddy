import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Add New Departure" });

export default async function AddNewDeparturePage() {
  await requireAdmin();
  return <ContentEditorPage typeKey="departures" />;
}
