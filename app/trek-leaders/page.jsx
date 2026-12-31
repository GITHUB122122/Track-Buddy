import AboutHeading from "@/components/about/AboutHeading";
import SupportHero from "@/components/support/SupportHero";
import FeatureGrid from "@/components/support/FeatureGrid";
import TeamSection from "@/components/support/TeamSection";
import { connection } from "next/server";
import { trekLeaders } from "@/data/support";
import { seoMetadata } from "@/lib/content/seo";
import { getActiveTeam } from "@/lib/content/public";

export const metadata = seoMetadata({
  title: "Our Trek Leaders | Tripophile",
  description: "Meet the people behind Tripophile journeys and learn why knowledgeable, well prepared trek leaders matter in the mountains.",
}, { path: "/trek-leaders" });

export default async function TrekLeadersPage() {
  await connection();
  const { hero, intro, teamHeading, emptyState } = trekLeaders;
  const team = await getActiveTeam(); // active profiles, in the order set in the admin
  return (
    <>
      <SupportHero content={hero} />

      <section aria-labelledby="leaders-intro" className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AboutHeading id="leaders-intro" eyebrow={intro.eyebrow} title={intro.title} accent={intro.accent} />
          <FeatureGrid items={intro.points} className="mt-10" />
        </div>
      </section>

      <TeamSection heading={teamHeading} team={team} emptyState={emptyState} />
    </>
  );
}
