import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/about/CoreValues";
import TravelPhilosophy from "@/components/about/TravelPhilosophy";
import AboutGallery from "@/components/about/AboutGallery";
import AboutCTA from "@/components/about/AboutCTA";
import { aboutCta, aboutGallery, aboutHero, coreValues, missionVision, ourStory, travelPhilosophy } from "@/data/about";

export const metadata = {
  title: "About Us | The Tripophile Story",
  description:
    "Discover the story, values and travel philosophy behind Tripophile and our approach to meaningful Himalayan adventures.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero content={aboutHero} />
      <OurStory content={ourStory} />
      <MissionVision content={missionVision} />
      <CoreValues content={coreValues} />
      <TravelPhilosophy content={travelPhilosophy} />
      <AboutGallery content={aboutGallery} />
      <AboutCTA content={aboutCta} />
    </>
  );
}
