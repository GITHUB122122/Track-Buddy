// Original URL for the Uttarakhand page, kept working. Renders the same shared template and data
// as /destinations/uttarakhand, which is the canonical address for search engines.
import { notFound } from "next/navigation";
import { connection } from "next/server";
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestinationPage, getSitePage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

export async function generateMetadata() {
  await connection();
  const destination = await getDestinationPage("uttarakhand");
  return destination ? seoMetadata(destination.seo, { path: "/destinations/uttarakhand" }) : {};
}

export default async function ExploreUttarakhandPage() {
  await connection();
  const destination = await getDestinationPage("uttarakhand");
  if (!destination) notFound();
  const { enquiryForm } = (await getSitePage("contact")).content;
  return <DestinationPage destination={destination} enquiryForm={enquiryForm} />;
}
