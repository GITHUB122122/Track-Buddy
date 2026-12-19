import { notFound } from "next/navigation";
import { connection } from "next/server";
import PackageDetailPage from "@/components/packages/PackageDetailPage";
import { getPackagePage, getSitePage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Every published package of a published destination has a page here; drafts, packages of another
// destination and unknown slugs are a 404.

export async function generateMetadata({ params }) {
  await connection();
  const { slug, package: packageSlug } = await params;
  const page = await getPackagePage(slug, packageSlug);
  if (!page) return {};
  const { pkg } = page;
  return seoMetadata(
    { title: pkg.seoTitle?.trim() || `${pkg.name} | Tripophile`, description: pkg.seoDescription?.trim() || pkg.summary || "", image: pkg.seoImage?.url || pkg.cover?.url || null },
    { path: `/destinations/${slug}/packages/${packageSlug}` }
  );
}

export default async function PackageRoute({ params }) {
  await connection();
  const { slug, package: packageSlug } = await params;
  const page = await getPackagePage(slug, packageSlug);
  if (!page) notFound();
  // The enquiry form uses the Contact page form content (admin Pages & Policies).
  const { enquiryForm } = (await getSitePage("contact")).content;
  return <PackageDetailPage data={page.pkg} destination={page.destination} others={page.others} enquiryForm={enquiryForm} />;
}
