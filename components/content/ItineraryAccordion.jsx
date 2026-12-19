"use client";

import { useId, useState } from "react";
import { CalendarDays, Minus, Plus } from "lucide-react";
import { Highlight } from "@/components/destinations/DestinationHeading";
import RichTextRenderer from "@/components/content/RichTextRenderer";
import SafeImage from "@/components/destinations/SafeImage";

const filled = (text) => typeof text === "string" && text.trim() !== "";
const isHtml = (text) => /<[a-z][\s\S]*>/i.test(text ?? "");

/**
 * Day by day itinerary as an accordion (several days can be open). Shared by trek and destination pages.
 * Two columns on large screens (heading, duration, note and photo on the left; days on the right), stacked on mobile.
 * content: { id, title, subtitle?, note?, duration?, image?: { url, alt }, days: [{ _id, title, details (rich text or plain), image?, distance?, altitude? }] }
 */
export default function ItineraryAccordion({ content }) {
  const days = (content.days ?? []).filter((d) => filled(d?.title) || filled(d?.details));
  const baseId = useId();
  const [open, setOpen] = useState(() => new Set([0]));
  // Days opened at least once: their photos are requested then, not for every collapsed day on page load.
  const [opened, setOpened] = useState(() => new Set([0]));
  if (!days.length) return null;
  const headingId = `${content.id ?? "itinerary"}-heading`;
  // Side photo: an explicit image, else the last gallery photo that is not the cover, else the cover.
  const photo =
    (content.image?.url && content.image) ||
    [...(content.gallery ?? [])].reverse().find((g) => g?.url && g.url !== content.cover?.url) ||
    (content.cover?.url ? content.cover : null);
  const toggle = (i) => {
    setOpened((current) => (current.has(i) ? current : new Set(current).add(i)));
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section aria-labelledby={headingId} className="py-10 lg:py-12">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[35fr_65fr] lg:gap-10">
        {/* Left column: heading, duration, provisional notice and a photo; stays in view while days are read. */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={headingId} className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance text-[#0F2A24] sm:text-5xl">
            {content.title.lead}
            {content.title.highlight && <Highlight>{content.title.highlight}</Highlight>}
            {content.title.tail}
          </h2>
          {filled(content.subtitle) && <p className="mt-4 text-base leading-relaxed text-[#0F2A24]/65">{content.subtitle}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0F2A24]/10 bg-white px-4 py-1.5 text-sm font-semibold text-[#0F2A24]">
              <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#2F7A55]" />
              {filled(content.duration) ? content.duration : `${days.length} day plan`}
            </span>
            {filled(content.note) && (
              <span className="rounded-full bg-[#F2B441]/20 px-4 py-1.5 text-xs font-semibold text-[#0F2A24]">{content.note}</span>
            )}
          </div>
          {photo && (
            <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl bg-[#0F2A24]/10 lg:aspect-[4/5]">
              <SafeImage src={photo.url} alt={photo.alt || "Trip photo"} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
            </div>
          )}
        </div>

        <ol className="space-y-3">
          {days.map((day, i) => {
            const isOpen = open.has(i);
            const buttonId = `${baseId}-d${i}`;
            const panelId = `${baseId}-p${i}`;
            const meta = [day.distance, day.altitude].filter(filled).join(" · ");
            return (
              <li
                key={day._id ?? i}
                className={`overflow-hidden rounded-2xl border bg-white shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)] transition-colors duration-300 ${
                  isOpen ? "border-[#2F7A55]/35" : "border-[#0F2A24]/10"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] sm:px-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-300 ${
                        isOpen ? "bg-[#0F2A24] text-[#F2B441]" : "bg-[#F2B441]/20 text-[#0F2A24]"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold tracking-wide text-[#2F7A55] uppercase">Day {i + 1}</span>
                      <span className="mt-0.5 block text-base leading-snug font-semibold text-[#0F2A24] sm:text-lg">{day.title || `Day ${i + 1}`}</span>
                      {meta && <span className="mt-0.5 block text-sm text-[#0F2A24]/55">{meta}</span>}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                        isOpen ? "border-[#0F2A24] bg-[#0F2A24] text-[#F2B441]" : "border-[#0F2A24]/15 text-[#0F2A24]"
                      }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 px-4 pb-5 sm:px-5 sm:pl-[4.75rem]">
                      {day.image?.url && (
                        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#0F2A24]/10">
                          {opened.has(i) && (
                            <SafeImage src={day.image.url} alt={day.image.alt || day.title || `Day ${i + 1}`} fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
                          )}
                        </div>
                      )}
                      {filled(day.details) &&
                        (isHtml(day.details) ? (
                          <RichTextRenderer html={day.details} className="text-[15px]! leading-relaxed!" />
                        ) : (
                          <p className="text-[15px] leading-relaxed whitespace-pre-line text-[#0F2A24]/70">{day.details}</p>
                        ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
