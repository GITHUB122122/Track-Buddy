import { ChevronDown, Search, X } from "lucide-react";
import { ALL_CATEGORY, hasActiveFilters } from "@/utils/trekFilters";

const field =
  "h-12 w-full rounded-full border border-[#0F2A24]/15 bg-white text-sm font-medium text-[#0F2A24] transition-colors hover:border-[#0F2A24]/35 focus-visible:border-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]";

function SelectField({ label, value, onChange, children }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${field} cursor-pointer appearance-none pr-10 pl-5`}>
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/60" />
    </label>
  );
}

/**
 * Search box, duration and sort selects, category pills and the Clear filters button.
 * Controlled: the parent owns `filters` and passes `onChange(patch)` and `onReset`.
 */
export default function TrekFilters({ filters, onChange, onReset, categories, allLabel, durations, showPriceSort }) {
  const hasSort = showPriceSort;
  const columns = hasSort ? "lg:grid-cols-[minmax(0,1fr)_200px_200px]" : "lg:grid-cols-[minmax(0,1fr)_200px]";

  return (
    <div className="mx-auto max-w-5xl">
      <div className={`grid gap-3 sm:grid-cols-2 ${columns}`}>
        <label className="relative block sm:col-span-2 lg:col-span-1">
          <span className="sr-only">Search treks by name</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/55" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Search by trek name"
            autoComplete="off"
            className={`${field} pr-5 pl-11 placeholder:text-[#0F2A24]/45`}
          />
        </label>

        {durations.length > 0 && (
          <SelectField label="Filter by duration" value={filters.duration} onChange={(duration) => onChange({ duration })}>
            <option value="any">Any duration</option>
            {durations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </SelectField>
        )}

        {hasSort && (
          <SelectField label="Sort treks" value={filters.sort} onChange={(sort) => onChange({ sort })}>
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </SelectField>
        )}
      </div>

      <div role="group" aria-label="Filter treks by category" className="mt-5 flex flex-wrap justify-center gap-2.5">
        {[{ id: ALL_CATEGORY, label: allLabel }, ...categories].map((category) => {
          const selected = filters.category === category.id;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange({ category: category.id })}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] ${
                selected
                  ? "border-[#0F2A24] bg-[#0F2A24] text-white"
                  : "border-[#0F2A24]/15 bg-white text-[#0F2A24] hover:border-[#0F2A24]/40"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          disabled={!hasActiveFilters(filters)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[#2F7A55] transition-colors hover:text-[#0F2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] disabled:cursor-not-allowed disabled:text-[#0F2A24]/35"
        >
          <X aria-hidden="true" className="h-4 w-4" />
          Clear filters
        </button>
      </div>
    </div>
  );
}
