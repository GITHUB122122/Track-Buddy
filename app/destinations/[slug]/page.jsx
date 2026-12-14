import { notFound } from "next/navigation";
import { connection } from "next/server";
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestinationPage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Every published destination in MongoDB has a page here; drafts and unknown slugs are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const destination = await getDestinationPage(slug);
  if (!destination) return {};
  return seoMetadata(destination.seo, { path: `/destinations/${slug}` });
}

export default async function DestinationRoute({ params }) {
  await connection();
  const { slug } = await params;
  const destination = await getDestinationPage(slug);
  if (!destination) notFound();
  return <DestinationPage destination={destination} />;
}
