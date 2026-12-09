"use client";

import TeamSection from "@/components/support/TeamSection";
import { trekLeaders } from "@/data/support";

/** One trek leader profile rendered with the public team section, as on /trek-leaders. */
export default function TeamPreview({ data }) {
  const member = {
    id: data.id ?? "preview",
    name: data.name || "Unnamed",
    image: data.photo?.url ?? null,
    designation: data.designation || "",
    biography: data.biography || "",
    experience: data.experience || "",
    isDemo: !!data.sample,
  };
  return (
    <div className="bg-[#F7F9F6] pt-36">
      <TeamSection heading={trekLeaders.teamHeading} team={[member]} emptyState={trekLeaders.emptyState} />
    </div>
  );
}
