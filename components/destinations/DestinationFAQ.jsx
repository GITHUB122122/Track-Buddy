"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";

/**
 * Accordion of questions; one open at a time.
 * content: { id, title, subtitle, items: [{ question, answer }], defaultOpen? (index, or -1 for none) }
 */
export default function DestinationFAQ({ content }) {
  const headingId = `${content.id ?? "faq"}-heading`;
  const baseId = useId();
  const [open, setOpen] = useState(content.defaultOpen ?? 0);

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
