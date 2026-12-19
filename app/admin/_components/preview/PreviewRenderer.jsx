"use client";

import { useEffect, useState } from "react";
import TrekPreview from "@/app/admin/_components/preview/TrekPreview";
import DestinationPreview from "@/app/admin/_components/preview/DestinationPreview";
import BlogPreview from "@/app/admin/_components/preview/BlogPreview";
import ReviewPreview from "@/app/admin/_components/preview/ReviewPreview";
import TeamPreview from "@/app/admin/_components/preview/TeamPreview";
import TrekRegionPreview from "@/app/admin/_components/preview/TrekRegionPreview";
import PackagePreview from "@/app/admin/_components/preview/PackagePreview";
import AffiliationsPreview from "@/app/admin/_components/preview/AffiliationsPreview";
import { PREVIEW_KEY } from "@/app/admin/_components/editor/PreviewPanel";

const templates = { trek: TrekPreview, destination: DestinationPreview, blog: BlogPreview, review: ReviewPreview, team: TeamPreview, trekRegion: TrekRegionPreview, package: PackagePreview, affiliations: AffiliationsPreview };

const readPreview = () => {
  try {
    return window.parent !== window ? window.parent[PREVIEW_KEY] ?? null : null;
  } catch {
    return null; // not same origin
  }
};

/**
 * Runs inside the editor's preview frame. Reads the unsaved content from the parent editor
 * window and renders it with the matching public page template. Links and forms are inert.
 */
export default function PreviewRenderer() {
  const [preview, setPreview] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPreview(readPreview());
    setReady(true);
    const onMessage = (e) => {
      if (e.origin === window.location.origin && e.data?.type === "tripophile-preview-update") setPreview(readPreview());
    };
    // Keep visitors inside the preview: links and form submissions do nothing here.
    const block = (e) => {
      const link = e.target.closest?.("a[href]");
      if (link && !link.getAttribute("href").startsWith("#")) e.preventDefault();
    };
    const blockSubmit = (e) => e.preventDefault();
    window.addEventListener("message", onMessage);
    document.addEventListener("click", block, true);
    document.addEventListener("submit", blockSubmit, true);
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", block, true);
      document.removeEventListener("submit", blockSubmit, true);
    };
  }, []);

  if (!ready) return <div className="min-h-dvh bg-[#0F2A24]" />;

  const Template = preview && templates[preview.type];
  if (!Template) {
    return (
      <div className="grid min-h-dvh place-items-center bg-[#0F2A24] px-5 pt-24 text-center">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Nothing to <em className="font-normal italic text-[#F2B441]">preview</em>
          </h1>
          <p className="mt-3 text-sm text-white/65">Open a preview from an admin editor or table.</p>
        </div>
      </div>
    );
  }
  return <Template data={preview.data} />;
}
