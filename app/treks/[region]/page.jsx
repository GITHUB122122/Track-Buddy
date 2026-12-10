import { notFound } from "next/navigation";
import { connection } from "next/server";
import TrekRegionPage from "@/components/treks/TrekRegionPage";
import { getTrekRegion } from "@/data/treks";
import { getTrekCardsForRegion } from "@/lib/content/public";

// The region page structure (hero, filters, sections) comes from data/treks; its trek list is the
// published treks for the region in MongoDB.

export async function generateMetadata({ params }) {
  const { region: slug } = await params;
  const region = getTrekRegion(slug);
  if (!region) return {};
  return {
    title: region.seo?.title ?? `Trekking in ${region.name} | Tripophile`,
    description: region.seo?.description,
  };
}

export default async function TrekRegionRoute({ params }) {
  await connection();
  const { region: slug } = await params;
  const region = getTrekRegion(slug);
  if (!region) notFound();
  return <TrekRegionPage region={{ ...region, treks: await getTrekCardsForRegion(slug) }} />;
}
