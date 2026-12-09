import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PreviewRenderer from "@/app/admin/_components/preview/PreviewRenderer";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";

export const metadata = adminMetadata({ title: "Preview" });

/** Rendered inside the editor's preview frame: the public header and footer around the draft content. */
export default async function PreviewPage() {
  await requireAdmin();
  return (
    <>
      <Header />
      <main>
        <PreviewRenderer />
      </main>
      <Footer />
    </>
  );
}
