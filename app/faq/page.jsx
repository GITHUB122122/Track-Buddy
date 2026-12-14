import SupportHero from "@/components/support/SupportHero";
import FaqAccordion from "@/components/support/FaqAccordion";
import ContactCTA from "@/components/contact/ContactCTA";
import { getSitePage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Questions, copy and SEO from the admin Pages & Policies section (defaults: data/support.js).
export async function generateMetadata() {
  return seoMetadata((await getSitePage("faq")).seo, { path: "/faq" });
}

export default async function FaqPage() {
  const { content: faqPage } = await getSitePage("faq");
  return (
    <>
      <SupportHero content={faqPage.hero} />
      <div className="px-5 py-12 sm:px-8 lg:py-16">
        <FaqAccordion categories={faqPage.categories} />
      </div>
      <ContactCTA content={faqPage.cta} />
    </>
  );
}
