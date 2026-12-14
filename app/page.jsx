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
import { getApprovedReviews, getPublishedArticles, getPublishedDestinations, getPublishedTreks } from "@/lib/content/public";
import { getHeroFeatured } from "@/lib/content/heroFeatured";
import { homeDestinations, homeSearchOptions, homeTreks } from "@/lib/content/homeView";

export default async function HomePage() {
  await connection(); // testimonials are the approved reviews in MongoDB
  // Published content from MongoDB. A database problem hides the affected cards, not the page.
  const [featured, treks, destinations, articles] = await Promise.all([
    getHeroFeatured().catch(() => []),
    getPublishedTreks().catch(() => []),
    getPublishedDestinations().catch(() => []),
    getPublishedArticles().catch(() => []),
  ]);
  const testimonials = (await getApprovedReviews()).slice(0, 6).map((r) => ({ name: r.author, quote: r.text, trip: r.trip }));
  const trekCards = homeTreks(treks);
  const search = homeSearchOptions(treks);
  return (
    <>
      <HeroSection featured={featured} search={search} />
      <BrandStats stats={brandStats} />
      <TrailMarquee />
      <FeaturedTrips treks={trekCards} styles={search.styles} regions={search.regions} />
      <WhyTrackBuddy />
      <PopularDestinations destinations={homeDestinations(destinations, treks)} />
      <AdventureExperiences />
      <UpcomingDepartures />
      <Testimonials items={testimonials} />
      <TravelStories articles={articles.slice(0, 3)} />
      <CTASection trips={trekCards.map((t) => ({ id: t.id, title: t.title }))} />
    </>
  );
}
