"use client";

import RichTextRenderer from "@/components/content/RichTextRenderer";
import PageHero from "@/components/content/PageHero";
import { GallerySection as PublicGallery, OverviewSection as PublicOverview } from "@/components/destinations/DestinationExtras";

// Shared helpers for the admin previews. The blocks are the public website components.

export const filled = (text) => typeof text === "string" && text.trim() !== "";
export const filledItems = (items = [], key) => items.filter((item) => filled(item[key]));

// Rich text uses the same renderer as the public website.
export { richTextClass } from "@/components/content/RichTextRenderer";
export const RichText = RichTextRenderer;

// Overview, gallery and hero blocks are the public components (shared with the website).
export const OverviewSection = (props) => <PublicOverview content={props} />;
export const GallerySection = (props) => <PublicGallery content={props} />;
export const PreviewHero = PageHero;

/** Placeholder shown when the editor is still empty. */
export function EmptyPreviewNote({ singular }) {
  return (
    <p className="mx-auto max-w-xl px-5 py-12 text-center text-sm text-[#0F2A24]/55">
      Add more content in the editor to see the rest of this {singular} page.
    </p>
  );
}
