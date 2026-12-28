import { notFound } from "next/navigation";
import { connection } from "next/server";
import TrekDetailPage from "@/components/treks/TrekDetailPage";
import { getPublishedTrek, getSitePage } from "@/lib/content/public";
import { hasTrekPage, trekPath } from "@/lib/content/trekView";
import { seoMetadata } from "@/lib/content/seo";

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
  return seoMetadata(
    { title: trek.seoTitle, description: trek.seoDescription, image: trek.seoImage },
    { path: trekPath(trek), fallback: { title: `${trek.name} | Tripophile`, description: trek.summary, image: trek.cover } }
  );
}

export default async function TrekRoute({ params }) {
  await connection();
  const trek = await findTrek(params);
  if (!trek) notFound();
  // The enquiry form uses the Contact page form content (admin Pages & Policies).
  const { enquiryForm } = (await getSitePage("contact")).content;
  return <TrekDetailPage data={trek} enquiryForm={enquiryForm} />;
}
