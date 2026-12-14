import ContentEditorPage from "@/app/admin/_components/content/ContentEditorPage";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Edit Departure" });

export default async function EditDeparturePage({ params }) {
  await requireAdmin();
  const { id } = await params;
  return <ContentEditorPage key={id} typeKey="departures" id={decodeURIComponent(id)} />;
}
