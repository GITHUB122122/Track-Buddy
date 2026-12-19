"use client";

import Affiliations from "@/components/layout/Affiliations";
import Footer from "@/components/layout/Footer";
import { isSampleLogo, liveAffiliations, previewAffiliations } from "@/lib/content/sitePages";

/**
 * Header & Footer editor preview: the recognitions and affiliations band above the footer, built from
 * the unsaved editor values. Every visible entry is shown, with unverified ones marked. The live website
 * shows the verified entries, or the visible sample logos (labelled) while there are none.
 */
export default function AffiliationsPreview({ data }) {
  const logos = (data.affiliations__logos ?? []).map((row) => ({
    organisation: row.organisation ?? "",
    image: row.image?.url ?? "",
    imageAlt: row.image?.alt ?? "",
    verified: row.verified === true,
    visible: row.visible === true,
  }));
  const live = liveAffiliations(logos).length;
  // While nothing is verified, the sample logos are what the live website shows, so they carry its label.
  const shown = previewAffiliations(logos).map((l) => (!live && isSampleLogo(l) ? { ...l, placeholder: true } : l));
  const content = { heading: data.affiliations__heading ?? "", accent: data.affiliations__accent ?? "", logos: shown };

  return (
    <div className="bg-[#F7F9F6] pt-32">
      <p className="mx-auto mb-8 max-w-3xl px-5 text-center text-sm text-[#0F2A24]/70">
        {live
          ? `${live} verified ${live === 1 ? "entry appears" : "entries appear"} on the live website. Entries marked not verified are shown here only.`
          : "No verified entries yet, so the live website shows the visible sample logos, labelled as samples for review. They are replaced once an entry is visible, verified and has an uploaded logo."}
      </p>
      {shown.length ? (
        <Affiliations content={content} showStatus />
      ) : (
        <p className="py-10 text-center text-sm text-[#0F2A24]/60">No visible entries with a logo.</p>
      )}
      <Footer />
    </div>
  );
}
