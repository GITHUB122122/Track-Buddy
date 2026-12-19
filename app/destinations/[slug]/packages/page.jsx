import { notFound } from "next/navigation";
import { connection } from "next/server";
import PageHero from "@/components/content/PageHero";
import PackageListing from "@/components/packages/PackageListing";
import ContactCTA from "@/components/contact/ContactCTA";
import { getPackageListing } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// All published tour packages of a published destination (admin Packages). A destination without
// published packages has no list page.

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const listing = await getPackageListing(slug);
  if (!listing?.packages.length) return {};
  const { name, heroImage } = listing.destination;
  return seoMetadata(
    { title: `${name} Tour Packages | Tripophile`, description: `Compare ${name} tour packages by duration and price, then enquire to tailor one to your trip.`, image: heroImage?.url ?? null },
    { path: `/destinations/${slug}/packages` }
  );
}

export default async function DestinationPackagesRoute({ params }) {
  await connection();
  const { slug } = await params;
  const listing = await getPackageListing(slug);
  if (!listing?.packages.length) notFound();
  const { name, location, heroImage } = listing.destination;
  return (
    <>
      <PageHero
        image={heroImage}
        eyebrow={location || name}
        title={`${name} tour packages`}
        accent="packages"
        description="Sample plans to start from. Every package can be tailored to your dates, group and budget."
      />
      <PackageListing content={{ id: "packages", title: { lead: "Choose your ", highlight: "package", tail: "" }, packages: listing.packages, moreHref: `/destinations/${slug}`, moreLabel: `Explore ${name}` }} />
      <ContactCTA
        content={{
          heading: "Not sure which",
          accent: "package?",
          description: "Tell us how you like to travel and we will suggest the right plan.",
          cta: "Contact Us",
          href: "/contact",
        }}
      />
    </>
  );
}
