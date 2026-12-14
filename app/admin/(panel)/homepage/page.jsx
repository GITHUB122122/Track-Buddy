import HomepageEditor from "@/app/admin/_components/HomepageEditor";
import { adminMetadata, requireAdmin } from "@/app/admin/_components/adminGuard";
import { mergeHomepage } from "@/lib/content/homepage";
import { connectToDatabase } from "@/lib/mongodb";
import HomePage from "@/models/HomePage";

export const metadata = adminMetadata({ title: "Homepage" });

export default async function AdminHomepagePage() {
  await requireAdmin();
  await connectToDatabase();
  const doc = await HomePage.findOne({ key: "home" }).lean();
  // Not saved yet: the editor starts from the current homepage content.
  return <HomepageEditor initial={JSON.parse(JSON.stringify(mergeHomepage(doc?.values)))} />;
}
