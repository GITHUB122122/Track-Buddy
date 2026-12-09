"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

/**
 * Grouped FAQ accordion; one answer open at a time across all groups.
 * Matches the styling of components/destinations/DestinationFAQ.jsx and adds category groups and
 * an optional link after each answer. categories: [{ id, title, items: [{ question, answer, link? }] }]
 */
export default function FaqAccordion({ categories }) {
  const baseId = useId();
  const [open, setOpen] = useState(`${categories[0]?.id}-0`);

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="FAQ topics" className="mb-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <a
            key={category.id}
            href={`#faq-${category.id}`}
            className="rounded-full border border-[#0F2A24]/15 bg-white px-4 py-2 text-sm font-medium text-[#0F2A24] transition-colors hover:border-[#0F2A24] hover:bg-[#0F2A24] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
          >
            {category.title}
          </a>
        ))}
      </nav>

      <div className="space-y-10">
        {categories.map((category) => (
          <section key={category.id} id={`faq-${category.id}`} aria-labelledby={`faq-${category.id}-title`} className="scroll-mt-28">
            <h2 id={`faq-${category.id}-title`} className="mb-4 font-display text-xl font-bold tracking-tight text-[#0F2A24] sm:text-2xl">
              {category.title}
            </h2>
            <div className="divide-y divide-[#0F2A24]/10 rounded-2xl border border-[#0F2A24]/10 bg-white px-5 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)] sm:px-7">
              {category.items.map((item, i) => {
                const key = `${category.id}-${i}`;
                const isOpen = open === key;
                const buttonId = `${baseId}-${key}-q`;
                const panelId = `${baseId}-${key}-a`;
                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : key)}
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
                        <div className="pb-5 sm:pr-12">
                          <p className="text-[15px] leading-relaxed text-[#0F2A24]/70">{item.answer}</p>
                          {item.link && (
                            <Link
                              href={item.link.href}
                              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F7A55] transition-colors hover:text-[#0F2A24]"
                            >
                              {item.link.label}
                              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
