import { notFound } from "next/navigation";
import { connection } from "next/server";
import TrekDetailPage from "@/components/treks/TrekDetailPage";
import { getPublishedTrek } from "@/lib/content/public";
import { hasTrekPage } from "@/lib/content/trekView";

// Published treks with detail content (introduction, itinerary or highlights) have a page here.

async function findTrek(params) {
  const { region, slug } = await params;
  const trek = await getPublishedTrek(region, slug);
  return trek && hasTrekPage(trek) ? trek : null;
}

export async function generateMetadata({ params }) {
  await connection();
  const trek = await findTrek(params);
  if (!trek) return {};
  return { title: `${trek.name} | Tripophile`, description: trek.summary };
}

export default async function TrekRoute({ params }) {
  await connection();
  const trek = await findTrek(params);
  if (!trek) notFound();
  return <TrekDetailPage data={trek} />;
}
