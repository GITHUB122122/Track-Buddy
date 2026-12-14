import { notFound } from "next/navigation";
import SitePageEditor from "@/app/admin/_components/SitePageEditor";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import { mergeSitePage, sitePage } from "@/lib/content/sitePages";
import { connectToDatabase } from "@/lib/mongodb";
import SitePage from "@/models/SitePage";

export async function generateMetadata({ params }) {
  const page = sitePage((await params).key);
  return adminMetadata({ title: page ? `Edit ${page.label}` : "Pages & Policies" });
}

export default async function AdminSitePageEditor({ params }) {
  await requireAdmin();
  const { key } = await params;
  if (!sitePage(key)) notFound();
  await connectToDatabase();
  const doc = await SitePage.findOne({ key }).lean();
  // Not saved yet: the editor starts from the page's current content.
  return <SitePageEditor pageKey={key} initial={JSON.parse(JSON.stringify(mergeSitePage(key, doc?.values)))} saved={!!doc} />;
}
