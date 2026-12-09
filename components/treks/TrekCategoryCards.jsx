"use client";

import { ArrowRight } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";
import { useTrekFilters } from "@/components/treks/TrekFilterContext";

/**
 * Photo cards that apply a category filter to the trek grid and scroll to the results.
 * Each item's `category` is a category id from the explorer section; `target` is that section's id.
 */
export default function TrekCategoryCards({ items, target }) {
  const { filters, selectCategory } = useTrekFilters();

  return (
    <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map((item) => {
        const active = filters.category === item.category;
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={active}
              onClick={() => selectCategory(item.category, target)}
              className={`group relative block aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-[#0F2A24] text-left transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] sm:rounded-[20px] ${
                active ? "ring-[3px] ring-[#F2B441] ring-offset-2 ring-offset-[#F7F9F6]" : "hover:shadow-[0_22px_40px_-22px_rgba(15,42,36,0.7)]"
              }`}
            >
              <SafeImage
                src={item.image}
                alt="" /* decorative: the button text already names the card */
                fill
                sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/90 via-[#0B1412]/35 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 block p-3.5 sm:p-5">
                <span className="block text-base leading-tight font-bold text-white sm:text-xl">{item.title}</span>
                <span className="mt-1.5 block text-xs leading-snug text-white/75 sm:text-sm sm:leading-relaxed">{item.text}</span>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2B441] sm:text-[13px]">
                  View treks
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
