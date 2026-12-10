import { connection } from "next/server";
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
import { getApprovedReviews } from "@/lib/content/public";

export default async function HomePage() {
  await connection(); // testimonials are the approved reviews in MongoDB
  const testimonials = (await getApprovedReviews()).slice(0, 6).map((r) => ({ name: r.author, quote: r.text, trip: r.trip }));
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
      <Testimonials items={testimonials} />
      <TravelStories />
      <CTASection />
    </>
  );
}
