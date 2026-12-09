"use client";

import { useMemo } from "react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";
import { sanitizeHtml } from "@/app/admin/_lib/sanitizeHtml";

// Shared helpers and preview-only blocks for TrekPreview and DestinationPreview.

export const filled = (text) => typeof text === "string" && text.trim() !== "";
export const filledItems = (items = [], key) => items.filter((item) => filled(item[key]));

// Article-style typography for sanitized rich text (matches components/blog/BlogArticle.jsx).
export const richTextClass =
  "text-base leading-[1.8] text-[#0F2A24]/75 sm:text-[1.0625rem] [&_a]:font-medium [&_a]:text-[#2F7A55] [&_a]:underline [&_a]:underline-offset-2 [&_b]:font-semibold [&_b]:text-[#0F2A24] [&_blockquote]:mt-8 [&_blockquote]:border-l-4 [&_blockquote]:border-[#F2B441] [&_blockquote]:pl-5 [&_blockquote]:font-display [&_blockquote]:text-xl [&_blockquote]:leading-relaxed [&_blockquote]:text-[#0F2A24] [&_blockquote]:italic [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-[1.625rem] [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-[#0F2A24] sm:[&_h2]:text-[1.875rem] [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#0F2A24] [&_h4]:mt-6 [&_h4]:font-bold [&_img]:mt-8 [&_img]:w-full [&_img]:rounded-[20px] [&_li]:mt-1.5 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-5 [&_strong]:font-semibold [&_strong]:text-[#0F2A24] [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6 [&>*:first-child]:mt-0";

export function RichText({ html, className = "" }) {
  const safe = useMemo(() => sanitizeHtml(html), [html]);
  if (!safe) return null;
  return (
    <div
      className={`${richTextClass} ${className}`}
      // Sanitized above with an allowlist.
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
}

/** Overview block: centred heading, short description and the rich text introduction. */
export function OverviewSection({ title, summary, introduction }) {
  if (!filled(summary) && !sanitizeHtml(introduction)) return null;
  return (
    <section aria-labelledby="overview-heading" className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id="overview-heading" title={title} subtitle={summary} />
        <RichText html={introduction} className="mx-auto mt-8 max-w-3xl" />
      </div>
    </section>
  );
}

/** Photo gallery: a large lead image with smaller tiles. */
export function GallerySection({ images = [], name, title }) {
  if (images.length === 0) return null;
  return (
    <section aria-labelledby="gallery-heading" className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id="gallery-heading" title={title} />
        <ul className="mt-8 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4">
          {images.map((image, i) => (
            <li key={image.id} className={`relative overflow-hidden rounded-2xl bg-[#0F2A24]/10 ${i === 0 && images.length > 2 ? "col-span-2 row-span-2" : ""}`}>
              <SafeImage
                src={image.url}
                alt={image.alt || `${name} photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Hero used when a destination has no complete price pair, or for treks: cover photo with overlay text. */
export function PreviewHero({ image, eyebrow, title, accent, description, children }) {
  const index = accent && title.lastIndexOf(accent);
  const hasAccent = accent && index > -1;
  return (
    <section className="relative overflow-hidden bg-[#0F2A24]">
      <SafeImage src={image?.url} alt={image?.alt || ""} fill sizes="100vw" preload className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0B1412]/55 to-[#0B1412]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/70 via-transparent to-[#0B1412]/45" />
      <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-center px-5 pt-28 pb-20 sm:px-8 md:min-h-[580px] lg:pt-32">
        <div className="max-w-4xl">
          {eyebrow && <p className="text-sm font-semibold tracking-wide text-[#F2B441]">{eyebrow}</p>}
          <h1 className="mt-3 font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance text-white sm:text-6xl md:text-7xl">
            {hasAccent ? (
              <>
                {title.slice(0, index)}
                <em className="font-normal italic text-[#F2B441]">{accent}</em>
                {title.slice(index + accent.length)}
              </>
            ) : (
              title
            )}
          </h1>
          {filled(description) && <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Placeholder shown when the editor is still empty. */
export function EmptyPreviewNote({ singular }) {
  return (
    <p className="mx-auto max-w-xl px-5 py-12 text-center text-sm text-[#0F2A24]/55">
      Add more content in the editor to see the rest of this {singular} page.
    </p>
  );
}
