import { ArrowRight } from "lucide-react";
import AboutHeading from "@/components/about/AboutHeading";
import Button from "@/components/ui/Button";
import SupportHero from "@/components/support/SupportHero";
import FeatureGrid from "@/components/support/FeatureGrid";
import GiftCardPreview from "@/components/support/GiftCardPreview";
import { giftCardPage } from "@/data/support";

export const metadata = {
  title: "Gift Cards | Tripophile",
  description: "Gift an unforgettable mountain journey with Tripophile. Contact our team to learn about gift card options.",
};

export default function GiftCardsPage() {
  const { hero, intro, points, card, enquiry } = giftCardPage;
  return (
    <>
      <SupportHero content={hero} />

      <section aria-labelledby="gift-intro" className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <AboutHeading id="gift-intro" eyebrow={intro.eyebrow} title={intro.title} accent={intro.accent} text={intro.text} />
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#0F2A24]/65">{enquiry.text}</p>
            <Button href={enquiry.href} size="lg" className="mt-7">
              {enquiry.cta}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          </div>
          <GiftCardPreview card={card} />
        </div>
      </section>

      <section aria-label="Gifting information" className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <FeatureGrid items={points} />
        </div>
      </section>
    </>
  );
}
