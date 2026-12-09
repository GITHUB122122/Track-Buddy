"use client";

import { useMemo } from "react";
import TrekCard from "@/components/treks/TrekCard";
import TrekFilters from "@/components/treks/TrekFilters";
import { useTrekFilters } from "@/components/treks/TrekFilterContext";
import { canSortByPrice, filterTreks } from "@/utils/trekFilters";

/**
 * Filter controls, result count and responsive trek grid. Everything runs in the browser.
 * `resultsId` is the id the trail category cards scroll to; the count element is focus target.
 */
export default function TrekGrid({ treks, categories, allLabel, durations, priceSort, emptyState, note, resultsId }) {
  const { filters, setFilter, reset } = useTrekFilters();

  const visible = useMemo(() => filterTreks(treks, filters, durations), [treks, filters, durations]);
  const categoryLabels = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c.label])), [categories]);
  const showPriceSort = priceSort && canSortByPrice(treks);

  return (
    <div id={resultsId} className="mt-10 scroll-mt-28">
      <TrekFilters
        filters={filters}
        onChange={setFilter}
        onReset={reset}
        categories={categories}
        allLabel={allLabel}
        durations={durations}
        showPriceSort={showPriceSort}
      />

      <p
        id={`${resultsId}-status`}
        role="status"
        tabIndex={-1}
        className="mt-2 text-center text-sm font-medium text-[#0F2A24]/65 outline-none"
      >
        {visible.length === 1 ? "1 trek found" : `${visible.length} treks found`}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((trek) => (
            <li key={trek.id} className="h-full">
              <TrekCard trek={trek} categoryLabel={categoryLabels[trek.categories[0]]} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-dashed border-[#0F2A24]/20 bg-white/70 px-6 py-12 text-center">
          <p className="text-base leading-relaxed text-[#0F2A24]/70">{emptyState}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 min-h-11 rounded-full border border-[#0F2A24]/20 bg-white px-6 text-sm font-semibold text-[#0F2A24] transition-colors hover:border-[#0F2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
          >
            Clear filters
          </button>
        </div>
      )}

      {note && <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#0F2A24]/55">{note}</p>}
    </div>
  );
}
