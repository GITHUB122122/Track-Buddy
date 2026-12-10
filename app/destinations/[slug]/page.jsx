import { notFound } from "next/navigation";
import { connection } from "next/server";
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestinationPage } from "@/lib/content/public";

// Every published destination in MongoDB has a page here; drafts and unknown slugs are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const destination = await getDestinationPage(slug);
  if (!destination) return {};
  return { title: destination.seo.title, description: destination.seo.description };
}

export default async function DestinationRoute({ params }) {
  await connection();
  const { slug } = await params;
  const destination = await getDestinationPage(slug);
  if (!destination) notFound();
  return <DestinationPage destination={destination} />;
}
