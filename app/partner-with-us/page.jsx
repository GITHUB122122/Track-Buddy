import AboutHeading from "@/components/about/AboutHeading";
import SafeImage from "@/components/destinations/SafeImage";
import SupportHero from "@/components/support/SupportHero";
import FeatureGrid from "@/components/support/FeatureGrid";
import PartnerForm from "@/components/support/PartnerForm";
import { partnerPage } from "@/data/support";

export const metadata = {
  title: "Partner With Us | Tripophile",
  description: "Partnership opportunities with Tripophile for travel agencies, hospitality providers, local travel professionals and tourism organizations.",
};

export default function PartnerPage() {
  const { hero, opportunitiesHeading, opportunities, image, imageAlt, form } = partnerPage;
  return (
    <>
      <SupportHero content={hero} />

      <section aria-labelledby="partner-opportunities" className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AboutHeading
            id="partner-opportunities"
            eyebrow={opportunitiesHeading.eyebrow}
            title={opportunitiesHeading.title}
            accent={opportunitiesHeading.accent}
            text={opportunitiesHeading.text}
          />
          <FeatureGrid items={opportunities} columns={4} className="mt-10" />
        </div>
      </section>

      <section aria-label="Partnership enquiry" className="pb-16 lg:pb-20">
        <div className="mx-auto grid max-w-7xl items-stretch gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-12">
          <div className="relative hidden min-h-[320px] overflow-hidden rounded-[24px] bg-[#0F2A24] lg:block">
            <SafeImage src={image} alt={imageAlt} fill sizes="40vw" className="object-cover" />
          </div>
          <PartnerForm content={form} />
        </div>
      </section>
    </>
  );
}
