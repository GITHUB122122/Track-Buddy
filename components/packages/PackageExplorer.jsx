"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";
import PackageCard from "@/components/destinations/PackageCard";
import {
  DEFAULT_PACKAGE_FILTERS,
  DURATION_RANGES,
  PACKAGE_CATEGORIES,
  PACKAGE_SORTS,
  PRICE_RANGES,
  filterPackages,
  hasActivePackageFilters,
} from "@/lib/content/packageView";

// Same field and pill styles as the trek filters (components/treks/TrekFilters.jsx).
const field =
  "h-12 w-full cursor-pointer appearance-none rounded-full border border-[#0F2A24]/15 bg-white pr-10 pl-5 text-sm font-medium text-[#0F2A24] transition-colors hover:border-[#0F2A24]/35 focus-visible:border-[#2F7A55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]";
const pill = (selected) =>
  `inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] ${
    selected ? "border-[#0F2A24] bg-[#0F2A24] text-white" : "border-[#0F2A24]/15 bg-white text-[#0F2A24] hover:border-[#0F2A24]/40"
  }`;
const clearButton =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-[#2F7A55] transition-colors hover:text-[#0F2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] disabled:cursor-not-allowed disabled:text-[#0F2A24]/35";

function Select({ label, value, onChange, options, anyLabel }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={field}>
        {anyLabel && <option value={anyLabel.value}>{anyLabel.label}</option>}
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/60" />
    </label>
  );
}

/** Keeps the address in step with the filters, so a filtered list can be shared or bookmarked. */
function syncUrl(filters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) if (value !== DEFAULT_PACKAGE_FILTERS[key]) params.set(key, value);
  const query = params.toString();
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

/**
 * Explore Packages: category tabs, destination, price and duration filters, sorting, a result count,
 * Clear filters and an empty state, over the shared package cards.
 * items: toExploreItem() cards; destinations: [{ slug, name }]; initialFilters: readPackageFilters().
 */
export default function PackageExplorer({ items = [], destinations = [], initialFilters = DEFAULT_PACKAGE_FILTERS }) {
  const [filters, setFilters] = useState(initialFilters);
  const results = useMemo(() => filterPackages(items, filters), [items, filters]);
  // Each tab shows how many packages it would list with the other filters kept.
  const tabCounts = useMemo(() => {
    const pool = filterPackages(items, filters, { ignore: "category" });
    return Object.fromEntries([["all", pool.length], ...PACKAGE_CATEGORIES.map((c) => [c.id, pool.filter((i) => i.categories.includes(c.id)).length])]);
  }, [items, filters]);

  const update = (patch) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    syncUrl(next);
  };
  const reset = () => update({ ...DEFAULT_PACKAGE_FILTERS, sort: filters.sort });
  const active = hasActivePackageFilters(filters);
  const label = (n) => `${n} ${n === 1 ? "package" : "packages"}`;

  return (
    <section id="packages" aria-labelledby="packages-heading" className="scroll-mt-24 py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading
          id="packages-heading"
          title={{ lead: "Find your ", highlight: "package", tail: "" }}
          subtitle="Choose a travel style, then narrow the list by destination, budget and trip length."
        />

        <div role="group" aria-label="Filter packages by travel category" className="mt-6 -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {[{ id: "all", label: "All" }, ...PACKAGE_CATEGORIES].map((c) => {
            const selected = filters.category === c.id;
            return (
              <button key={c.id} type="button" aria-pressed={selected} onClick={() => update({ category: c.id })} className={`${pill(selected)} shrink-0`}>
                {c.label}
                <span className={`text-xs font-medium ${selected ? "text-[#F2B441]" : "text-[#0F2A24]/50"}`}>{tabCounts[c.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="mx-auto mt-5 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Select
            label="Filter by destination"
            value={filters.destination}
            onChange={(destination) => update({ destination })}
            anyLabel={{ value: "all", label: "All destinations" }}
            options={destinations.map((d) => ({ id: d.slug, label: d.name }))}
          />
          <Select label="Filter by price per person" value={filters.price} onChange={(price) => update({ price })} anyLabel={{ value: "any", label: "Any budget" }} options={PRICE_RANGES} />
          <Select label="Filter by duration" value={filters.duration} onChange={(duration) => update({ duration })} anyLabel={{ value: "any", label: "Any duration" }} options={DURATION_RANGES} />
          <Select label="Sort packages" value={filters.sort} onChange={(sort) => update({ sort })} options={PACKAGE_SORTS} />
        </div>

        <div className="mx-auto mt-4 flex max-w-5xl items-center justify-between gap-4">
          <p aria-live="polite" className="text-sm text-[#0F2A24]/70">
            {active ? `Showing ${label(results.length)} of ${items.length}` : `Showing all ${label(items.length)}`}
          </p>
          <button type="button" onClick={reset} disabled={!active} className={clearButton}>
            <X aria-hidden="true" className="h-4 w-4" />
            Clear filters
          </button>
        </div>

        {results.length ? (
          // One or two packages are centred at card width, as in the destination package listing.
          <ul className={`mx-auto mt-6 grid gap-5 ${results.length === 1 ? "max-w-sm" : results.length === 2 ? "max-w-3xl sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {results.map((pkg) => (
              <li key={pkg.id} className="animate-fade-up motion-reduce:animate-none">
                <PackageCard pkg={pkg} />
                {pkg.destinationName && <p className="mt-2 px-1 text-xs font-medium text-[#0F2A24]/60">{pkg.destinationName}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-[#0F2A24]/10 bg-[#F7F9F6] px-6 py-10 text-center">
            <p className="text-lg font-semibold text-[#0F2A24]">No packages match these filters</p>
            <p className="mt-2 text-sm text-[#0F2A24]/70">Try another category or a wider budget, or tell us what you have in mind and we will plan it with you.</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button type="button" onClick={reset} className={pill(true)}>
                Clear filters
              </button>
              <Link href="/contact" className={pill(false)}>
                Contact us
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
