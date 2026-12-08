import { notFound } from "next/navigation";
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestination, getDestinationSlugs } from "@/data/destinations";

// Only slugs registered in data/destinations/index.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getDestinationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};
  return {
    title: destination.seo?.title ?? `Explore ${destination.name} | TrackBuddy`,
    description: destination.seo?.description,
  };
}

export default async function DestinationRoute({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();
  return <DestinationPage destination={destination} />;
}
