import SupportHero from "@/components/support/SupportHero";
import FaqAccordion from "@/components/support/FaqAccordion";
import ContactCTA from "@/components/contact/ContactCTA";
import { faqPage } from "@/data/support";

export const metadata = {
  title: "FAQs | Tripophile",
  description: "Answers to common questions about travelling with Tripophile: booking, trip preparation, destinations, group travel and cancellations.",
};

export default function FaqPage() {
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
