import { Fragment } from "react";
import { connection } from "next/server";
import HeroSection from "@/components/home/HeroSection";
import BrandStats from "@/components/home/BrandStats";
import TrailMarquee from "@/components/home/TrailMarquee";
import FeaturedTrips from "@/components/home/FeaturedTrips";
import WhyTrackBuddy from "@/components/home/WhyTrackBuddy";
import PopularDestinations from "@/components/home/PopularDestinations";
import AdventureExperiences from "@/components/home/AdventureExperiences";
import UpcomingDepartures from "@/components/home/UpcomingDepartures";
import Testimonials from "@/components/home/Testimonials";
import TravelStories from "@/components/home/TravelStories";
import CTASection from "@/components/home/CTASection";
import { getApprovedReviews, getHomepageSettings, getPublishedArticles, getPublishedDestinations, getPublishedTreks } from "@/lib/content/public";
import { getHeroFeatured } from "@/lib/content/heroFeatured";
import { homeDepartures, homeDestinations, homeSearchOptions, homeTreks } from "@/lib/content/homeView";
import { activeAnnouncement, mergeHomepage, pickBySlug, visibleSections } from "@/lib/content/homepage";

export const metadata = { alternates: { canonical: "/" } };

const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

export default async function HomePage() {
  await connection(); // testimonials are the approved reviews in MongoDB
  // Homepage settings from the admin Homepage page (the original content until it is saved).
  const home = await getHomepageSettings().catch(() => mergeHomepage(null));
  // Published content from MongoDB. A database problem hides the affected cards, not the page.
  const [featured, treks, destinations, articles] = await Promise.all([
    home.hideCarousel ? [] : getHeroFeatured(home.carouselItems).catch(() => []),
    getPublishedTreks().catch(() => []),
    getPublishedDestinations().catch(() => []),
    getPublishedArticles().catch(() => []),
  ]);
  const testimonials = (await getApprovedReviews()).slice(0, 6).map((r) => ({ name: r.author, quote: r.text, trip: r.trip }));
  const allTreks = homeTreks(treks);
  const search = homeSearchOptions(treks);

  const hero = {
    image: home.heroImage?.url,
    imageAlt: home.heroImage?.alt,
    eyebrow: home.heroEyebrow,
    headingLead: home.heroHeadingLead,
    headingRest: home.heroHeadingRest,
    accent: home.heroAccent,
    description: home.heroDescription,
    primaryLabel: home.heroPrimaryLabel,
    primaryHref: home.heroPrimaryHref,
    secondaryLabel: home.heroSecondaryLabel,
    secondaryHref: home.heroSecondaryHref,
  };
  // A statistic without a value shows "Updating", as before.
  const stats = home.hideStats
    ? []
    : (home.stats ?? []).map((s) => ({ id: s._id, icon: s.icon, value: s.value || null, pendingText: "Updating", label: s.label, isPlaceholder: !s.value }));

  const sections = {
    marquee: <TrailMarquee />,
    trips: <FeaturedTrips treks={pickBySlug(allTreks, home.featuredTreks, (t) => t.id)} styles={search.styles} regions={search.regions} />,
    why: <WhyTrackBuddy />,
    // Without a selection on the admin Homepage page, the six newest destinations fill the mosaic.
    destinations: <PopularDestinations destinations={pickBySlug(homeDestinations(destinations, treks), home.featuredDestinations, (d) => d.id, (all) => all.slice(0, 6))} />,
    experiences: <AdventureExperiences />,
    departures: <UpcomingDepartures departures={homeDepartures(treks)} />,
    testimonials: <Testimonials items={testimonials} />,
    journal: <TravelStories articles={pickBySlug(articles, home.featuredBlogs, (a) => a.slug).slice(0, 3)} />,
    plan: <CTASection trips={allTreks.map((t) => ({ id: t.id, title: t.title }))} />,
  };

  return (
    <>
      <HeroSection
        featured={featured}
        search={search}
        hero={hero}
        announcement={activeAnnouncement(home, todayInIndia())}
        carouselSeconds={Number(home.carouselSeconds) || 5}
      />
      <BrandStats stats={stats} />
      {visibleSections(home).map((key) => (
        <Fragment key={key}>{sections[key]}</Fragment>
      ))}
    </>
  );
}
