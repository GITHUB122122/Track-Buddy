"use client";

import TrekRegionPage from "@/components/treks/TrekRegionPage";
import { buildRegionPage } from "@/data/treks/template";
import { regionSlug } from "@/lib/content/paths";
import { isListed, toTrekCard } from "@/lib/content/trekView";

/** Trek region preview: the shared region template with the unsaved values and the region's published treks. */
export default function TrekRegionPreview({ data }) {
  const { previewContext, ...content } = data;
  const slug = regionSlug(content.name);
  const name = String(content.name ?? "").trim() || "this region";
  const treks = (previewContext?.treks ?? [])
    .filter((t) => t.status === "Published" && isListed(t) && regionSlug(t.region) === slug)
    .map(toTrekCard);
  return (
    <>
      <TrekRegionPage region={buildRegionPage({ slug, name, treks, content })} />
      {!treks.length && (
        <p className="mx-auto max-w-xl px-5 py-12 text-center text-sm text-[#0F2A24]/55">
          This region has no published treks yet, so its page is not shown on the website.
        </p>
      )}
    </>
  );
}
