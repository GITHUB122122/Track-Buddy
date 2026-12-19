"use client";

import Affiliations from "@/components/layout/Affiliations";
import Footer from "@/components/layout/Footer";
import { liveAffiliations, previewAffiliations } from "@/lib/content/sitePages";

/**
 * Header & Footer editor preview: the recognitions and affiliations band above the footer, built from
 * the unsaved editor values. Every visible entry is shown, with unverified ones marked, so the sample
 * logos can be reviewed; the live website shows only the verified entries.
 */
export default function AffiliationsPreview({ data }) {
  const logos = (data.affiliations__logos ?? []).map((row) => ({
    organisation: row.organisation ?? "",
    image: row.image?.url ?? "",
    imageAlt: row.image?.alt ?? "",
    verified: row.verified === true,
    visible: row.visible === true,
  }));
  const shown = previewAffiliations(logos);
  const live = liveAffiliations(logos).length;
  const content = { heading: data.affiliations__heading ?? "", accent: data.affiliations__accent ?? "", logos: shown };

  return (
    <div className="bg-[#F7F9F6] pt-32">
      <p className="mx-auto mb-8 max-w-3xl px-5 text-center text-sm text-[#0F2A24]/70">
        {live
          ? `${live} verified ${live === 1 ? "entry appears" : "entries appear"} on the live website. Entries marked not verified are shown here only.`
          : "No verified entries yet, so this band is hidden on the live website. It appears once an entry is visible, verified and has an uploaded logo."}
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
