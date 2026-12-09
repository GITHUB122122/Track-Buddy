import { notFound } from "next/navigation";
import TrekRegionPage from "@/components/treks/TrekRegionPage";
import { getTrekRegion, getTrekRegionSlugs } from "@/data/treks";

// Only regions registered in data/treks/index.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getTrekRegionSlugs().map((region) => ({ region }));
}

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
  const { region: slug } = await params;
  const region = getTrekRegion(slug);
  if (!region) notFound();
  return <TrekRegionPage region={region} />;
}
