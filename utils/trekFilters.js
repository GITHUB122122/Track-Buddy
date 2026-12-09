// Search, filter and sort logic for the regional trekking pages. Pure functions with no imports,
// so it is easy to test and shared by every trekking region.

export const ALL_CATEGORY = "all";
export const ANY_DURATION = "any";
export const DEFAULT_SORT = "recommended";

export const defaultFilters = {
  query: "",
  category: ALL_CATEGORY,
  duration: ANY_DURATION,
  sort: DEFAULT_SORT,
};

/** True when any filter differs from its default, which enables the Clear filters button. */
export const hasActiveFilters = (filters) =>
  filters.query.trim() !== "" ||
  filters.category !== ALL_CATEGORY ||
  filters.duration !== ANY_DURATION ||
  filters.sort !== DEFAULT_SORT;

/** Price sorting is offered only when every trek in the region has a numeric price. */
export const canSortByPrice = (treks) =>
  treks.length > 0 && treks.every((trek) => Number.isFinite(trek.price));

/**
 * Applies the search text, category and duration, then the sort order.
 * `durations` is the region's list of { id, min?, max? } day ranges (inclusive).
 * Returns a new array; the input is never mutated.
 */
export function filterTreks(treks, filters, durations = []) {
  const query = filters.query.trim().toLowerCase();
  const range = durations.find((d) => d.id === filters.duration);

  const matches = treks.filter((trek) => {
    if (query && !trek.title.toLowerCase().includes(query)) return false;
    if (filters.category !== ALL_CATEGORY && !trek.categories?.includes(filters.category)) return false;
    if (range) {
      if (range.min != null && trek.days < range.min) return false;
      if (range.max != null && trek.days > range.max) return false;
    }
    return true;
  });

  if (filters.sort === "price-asc") return [...matches].sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") return [...matches].sort((a, b) => b.price - a.price);
  return matches;
}
