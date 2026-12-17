"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import RichTextRenderer from "@/components/content/RichTextRenderer";
import SafeImage from "@/components/destinations/SafeImage";

const filled = (text) => typeof text === "string" && text.trim() !== "";
const isHtml = (text) => /<[a-z][\s\S]*>/i.test(text ?? "");

/**
 * Day by day itinerary as an accordion (several days can be open). Shared by trek and destination pages.
 * content: { id, title, subtitle?, note?, days: [{ _id, title, details (rich text or plain), image?, distance?, altitude? }] }
 */
export default function ItineraryAccordion({ content }) {
  const days = (content.days ?? []).filter((d) => filled(d?.title) || filled(d?.details));
  const baseId = useId();
  const [open, setOpen] = useState(() => new Set([0]));
  if (!days.length) return null;
  const headingId = `${content.id ?? "itinerary"}-heading`;
  const toggle = (i) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section aria-labelledby={headingId} className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} />
        {filled(content.note) && (
          <p className="mx-auto mt-4 w-fit rounded-full bg-[#F2B441]/20 px-4 py-1.5 text-center text-xs font-semibold text-[#0F2A24]">{content.note}</p>
        )}

        <ol className="mx-auto mt-8 max-w-3xl space-y-3">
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
                          <SafeImage src={day.image.url} alt={day.image.alt || day.title || `Day ${i + 1}`} fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover" />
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
