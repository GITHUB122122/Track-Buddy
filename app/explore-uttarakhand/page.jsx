// Original URL for the Uttarakhand page, kept working. Renders the same shared template and data
// as /destinations/uttarakhand.
import DestinationPage from "@/components/destinations/DestinationPage";
import { getDestination } from "@/data/destinations";

const destination = getDestination("uttarakhand");

export const metadata = {
  title: destination.seo.title,
  description: destination.seo.description,
};

export default function ExploreUttarakhandPage() {
  return <DestinationPage destination={destination} />;
}
