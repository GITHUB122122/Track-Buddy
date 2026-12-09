// Maps a section `type` from a trekking region config to the component that renders it.
// Each renderer receives (section, region). To add a section type: build the component, import it
// here and add an entry. Any region can then use { type: "<your-type>", ... } in its sections.
// Existing destination and contact components are reused as they are.

import DestinationQuickFacts from "@/components/destinations/DestinationQuickFacts";
import DestinationFAQ from "@/components/destinations/DestinationFAQ";
import ContactCTA from "@/components/contact/ContactCTA";
import TrekExplorer from "@/components/treks/TrekExplorer";
import TrekCategories from "@/components/treks/TrekCategories";
import WhyTrekWithUs from "@/components/treks/WhyTrekWithUs";

export const trekSectionRegistry = {
  "quick-facts": (section) => <DestinationQuickFacts content={section} />,
  "trek-explorer": (section, region) => <TrekExplorer section={section} treks={region.treks} />,
  "trail-categories": (section) => <TrekCategories content={section} />,
  features: (section) => <WhyTrekWithUs content={section} />,
  faq: (section) => <DestinationFAQ content={section} />,
  cta: (section) => <ContactCTA content={section} />,
};
