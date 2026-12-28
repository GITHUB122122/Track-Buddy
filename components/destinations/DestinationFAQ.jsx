"use client";

import { useId, useState } from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import DestinationHeading, { Highlight } from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";
import Button from "@/components/ui/Button";

/**
 * Accordion of questions; one open at a time.
 * content: { id, title, subtitle, items: [{ question, answer }], defaultOpen? (index, or -1 for none),
 *   variant?: "split" (detail pages: forest green band, package photo panel on the left), image?,
 *   ctaHref? (the split band's button: the page's enquiry form, "#enquiry"; the Contact page by default) }
 */
export default function DestinationFAQ({ content }) {
  const headingId = `${content.id ?? "faq"}-heading`;
  const baseId = useId();
  const [open, setOpen] = useState(content.defaultOpen ?? 0);

  if (content.variant === "split") return <SplitFAQ content={content} headingId={headingId} baseId={baseId} open={open} setOpen={setOpen} />;

  return (
    <section aria-labelledby={headingId} className="pt-4 pb-16 lg:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} />

        <div className="mx-auto mt-8 max-w-3xl divide-y divide-[#0F2A24]/10 rounded-2xl border border-[#0F2A24]/10 bg-white px-5 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)] sm:px-7">
          {content.items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] leading-snug font-semibold text-[#0F2A24] transition-colors hover:text-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] sm:text-base"
                  >
                    {item.question}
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
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 pb-5 text-[15px] leading-relaxed text-[#0F2A24]/70">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Detail page FAQ: photo panel with the heading and contact button (40%), accordion cards (60%). */
function SplitFAQ({ content, headingId, baseId, open, setOpen }) {
  const image = content.image?.url ? content.image : null;
  return (
    <section aria-labelledby={headingId} className="bg-[#0F2A24] py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[2fr_3fr] lg:gap-8">
        <div className="relative isolate flex min-h-[280px] flex-col justify-end overflow-hidden rounded-3xl bg-[#1A4438] p-7 sm:min-h-[340px] sm:p-9">
          {image && <SafeImage src={image.url} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="-z-20 object-cover" />}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0F2A24] via-[#0F2A24]/70 to-[#0F2A24]/30" />
          <p className="text-xs font-semibold tracking-[0.18em] text-[#F2B441] uppercase">Frequently asked questions</p>
          <h2 id={headingId} className="font-display mt-3 text-3xl leading-[1.08] font-bold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.6rem]">
            Before you pack <Highlight dark>your bags.</Highlight>
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75 sm:text-[15px]">
            {content.subtitle || "Quick answers to common questions. Still unsure? Our team is happy to help."}
          </p>
          <Button href={content.ctaHref || "/contact"} size="md" className="mt-6 self-start">
            Talk to our team
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {content.items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div key={item.question} className={`rounded-2xl border transition-colors duration-300 ${isOpen ? "border-[#F2B441]/30 bg-[#1F5244]" : "border-white/10 bg-[#1A4438] hover:bg-[#1F5244]"}`}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-[15px] leading-snug font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] sm:px-6 sm:text-base"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[#F2B441] transition-[transform,background-color,border-color] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "rotate-45 border-[#F2B441] bg-[#F2B441]/15" : "border-[#F2B441]/40"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pr-14 pb-5 text-[15px] leading-relaxed text-white/75 sm:px-6 sm:pr-16">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
