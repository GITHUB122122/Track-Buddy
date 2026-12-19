import { connection } from "next/server";
import PageHero from "@/components/content/PageHero";
import PackageExplorer from "@/components/packages/PackageExplorer";
import ContactCTA from "@/components/contact/ContactCTA";
import { getExplorePackages } from "@/lib/content/public";
import { readPackageFilters } from "@/lib/content/packageView";
import { seoMetadata } from "@/lib/content/seo";

// Explore Packages: every published tour package (admin Packages) of a published destination, with
// category tabs and filters. Cards link to the existing package pages. Links such as
// /packages?category=honeymoon open with that tab selected.

export async function generateMetadata() {
  return seoMetadata(
    {
      title: "Explore Tour Packages | Tripophile",
      description: "Browse group tours, honeymoon, family, domestic, international and pilgrimage packages, then filter by destination, budget and duration.",
    },
    { path: "/packages" }
  );
}

export default async function PackagesRoute({ searchParams }) {
  await connection();
  const [{ items, destinations }, params] = await Promise.all([getExplorePackages().catch(() => ({ items: [], destinations: [] })), searchParams]);
  const filters = readPackageFilters(params, destinations);
  const heroImage = items[0]?.image ? { url: items[0].image, alt: items[0].imageAlt } : null;
  return (
    <>
      <PageHero
        image={heroImage}
        eyebrow="Tour packages"
        title="Explore packages"
        accent="packages"
        description="Sample plans across India and abroad. Every package can be tailored to your dates, group and budget."
      />
      {/* Keyed by the requested filters, so a menu link to another category resets the explorer. */}
      <PackageExplorer key={JSON.stringify(filters)} items={items} destinations={destinations} initialFilters={filters} />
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
