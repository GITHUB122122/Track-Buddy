import PolicyPage, { policyMetadata } from "@/components/policies/PolicyPage";
import { getSitePage } from "@/lib/content/public";

// Wording, approval and SEO from the admin Pages & Policies section (defaults: data/policies.js).
export async function generateMetadata() {
  const { content, seo } = await getSitePage("terms-and-conditions");
  return policyMetadata(content, seo);
}

export default async function Page() {
  return <PolicyPage policy={(await getSitePage("terms-and-conditions")).content} />;
}
