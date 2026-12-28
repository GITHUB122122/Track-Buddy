// Maps a section `type` from a destination config to the component that renders it.
// To add a new section type: build the component in components/destinations/, import it here
// and add an entry. Any destination can then use { type: "<your-type>", ... } in its sections.

import PackageSection from "@/components/destinations/PackageSection";
import GroupTravelBanner from "@/components/destinations/GroupTravelBanner";
import TrustSection from "@/components/destinations/TrustSection";
import WhyTrackBuddy from "@/components/destinations/WhyTrackBuddy";
import DestinationQuickFacts from "@/components/destinations/DestinationQuickFacts";
import ExperienceGrid from "@/components/destinations/ExperienceGrid";
import FeaturedDestinations from "@/components/destinations/FeaturedDestinations";
import SeasonExplorer from "@/components/destinations/SeasonExplorer";
import DestinationFAQ from "@/components/destinations/DestinationFAQ";
import { CustomSections, GallerySection, OverviewSection } from "@/components/destinations/DestinationExtras";
import ItineraryAccordion from "@/components/content/ItineraryAccordion";
import { HighlightsSection, InclusionsSection } from "@/components/content/PackageSections";
import PackageListing from "@/components/packages/PackageListing";
import TripEnquiry from "@/components/contact/TripEnquiry";

export const sectionRegistry = {
  packages: (section) => <PackageSection section={section} />,
  "group-banner": (section) => <GroupTravelBanner content={section} />,
  trust: (section) => <TrustSection content={section} />,
  features: (section) => <WhyTrackBuddy content={section} />,
  "quick-facts": (section) => <DestinationQuickFacts content={section} />,
  "experience-grid": (section) => <ExperienceGrid content={section} />,
  "featured-grid": (section) => <FeaturedDestinations content={section} />,
  seasons: (section) => <SeasonExplorer content={section} />,
  faq: (section) => <DestinationFAQ content={section} />,
  overview: (section) => <OverviewSection content={section} />,
  gallery: (section) => <GallerySection content={section} />,
  "custom-sections": (section) => <CustomSections content={section} />,
  highlights: (section) => <HighlightsSection content={section} />,
  itinerary: (section) => <ItineraryAccordion content={section} />,
  inclusions: (section) => <InclusionsSection content={section} />,
  "package-listing": (section) => <PackageListing content={section} />,
  // context.enquiryForm: the Contact page form content (admin Pages & Policies), passed by DestinationPage.
  enquiry: (section, context) => (
    <TripEnquiry
      kind={section.kind}
      id={section.slug}
      name={section.name}
      duration={section.duration}
      price={section.price}
      priceIndicative={section.priceIndicative}
      note={section.note}
      enquiryForm={context?.enquiryForm}
    />
  ),
};
