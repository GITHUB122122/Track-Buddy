// Original URL for the Uttarakhand page, kept working. Renders the same shared template and data
// as /destinations/uttarakhand.
import { notFound } from "next/navigation";
import { connection } from "next/server";
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestinationPage, getSitePage } from "@/lib/content/public";

export async function generateMetadata() {
  await connection();
  const destination = await getDestinationPage("uttarakhand");
  return destination ? { title: destination.seo.title, description: destination.seo.description } : {};
}

export default async function ExploreUttarakhandPage() {
  await connection();
  const destination = await getDestinationPage("uttarakhand");
  if (!destination) notFound();
  const { enquiryForm } = (await getSitePage("contact")).content;
  return <DestinationPage destination={destination} enquiryForm={enquiryForm} />;
}
