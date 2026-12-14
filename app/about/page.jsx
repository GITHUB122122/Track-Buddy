import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import CoreValues from "@/components/about/CoreValues";
import TravelPhilosophy from "@/components/about/TravelPhilosophy";
import AboutGallery from "@/components/about/AboutGallery";
import AboutCTA from "@/components/about/AboutCTA";
import { getSitePage } from "@/lib/content/public";
import { seoMetadata } from "@/lib/content/seo";

// Copy, images and SEO from the admin Pages & Policies section (defaults: data/about.js).
export async function generateMetadata() {
  const { seo, content } = await getSitePage("about");
  return seoMetadata(seo, { path: "/about", fallback: { image: content.aboutHero.image?.src } });
}

export default async function AboutPage() {
  const { content } = await getSitePage("about");
  const { aboutHero, ourStory, missionVision, coreValues, travelPhilosophy, aboutGallery, aboutCta } = content;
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
