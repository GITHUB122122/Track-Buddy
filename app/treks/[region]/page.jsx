import { notFound } from "next/navigation";
import { connection } from "next/server";
import TrekRegionPage from "@/components/treks/TrekRegionPage";
import { getTrekRegionPage } from "@/lib/content/public";

// One page per region with published treks in MongoDB, all built by the shared template
// (data/treks/template.js) with content from Trek Regions in the admin. Unknown regions, or
// regions whose treks are all drafts or deleted, are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { region: slug } = await params;
  const region = await getTrekRegionPage(slug);
  if (!region) return {};
  return {
    title: region.seo?.title ?? `Trekking in ${region.name} | Tripophile`,
    description: region.seo?.description,
    alternates: { canonical: `/treks/${slug}` },
  };
}

export default async function TrekRegionRoute({ params }) {
  await connection();
  const { region: slug } = await params;
  const region = await getTrekRegionPage(slug);
  if (!region) notFound();
  return <TrekRegionPage region={region} />;
}
