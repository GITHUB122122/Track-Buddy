import HeroSection from "@/components/home/HeroSection";
import BrandStats from "@/components/home/BrandStats";
import TrailMarquee from "@/components/home/TrailMarquee";
import { brandStats } from "@/data/brandStats";
import FeaturedTrips from "@/components/home/FeaturedTrips";
import WhyTrackBuddy from "@/components/home/WhyTrackBuddy";
import PopularDestinations from "@/components/home/PopularDestinations";
import AdventureExperiences from "@/components/home/AdventureExperiences";
import UpcomingDepartures from "@/components/home/UpcomingDepartures";
import Testimonials from "@/components/home/Testimonials";
import TravelStories from "@/components/home/TravelStories";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStats stats={brandStats} />
      <TrailMarquee />
      <FeaturedTrips />
      <WhyTrackBuddy />
      <PopularDestinations />
      <AdventureExperiences />
      <UpcomingDepartures />
      <Testimonials />
      <TravelStories />
      <CTASection />
    </>
  );
}
