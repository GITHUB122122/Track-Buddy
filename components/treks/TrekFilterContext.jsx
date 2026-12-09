"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { defaultFilters } from "@/utils/trekFilters";

const TrekFilterContext = createContext(null);

/**
 * Holds the search, category, duration and sort state so the trail category cards (further down
 * the page) can drive the trek grid. Wraps the page, but the sections stay server components
 * because they are passed in as children.
 */
export function TrekFilterProvider({ children }) {
  const [filters, setFilters] = useState(defaultFilters);

  const setFilter = useCallback((patch) => setFilters((current) => ({ ...current, ...patch })), []);
  const reset = useCallback(() => setFilters(defaultFilters), []);

  /**
   * Applies one category, clears the other filters so a leftover search cannot hide the results,
   * then scrolls to the results and moves focus to the result count for keyboard and screen reader users.
   */
  const selectCategory = useCallback((category, targetId) => {
    setFilters({ ...defaultFilters, category });

    const results = document.getElementById(`${targetId}-results`);
    if (!results) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    results.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    document.getElementById(`${targetId}-results-status`)?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(() => ({ filters, setFilter, reset, selectCategory }), [filters, setFilter, reset, selectCategory]);

  return <TrekFilterContext.Provider value={value}>{children}</TrekFilterContext.Provider>;
}

export function useTrekFilters() {
  const context = useContext(TrekFilterContext);
  if (!context) throw new Error("useTrekFilters must be used inside a TrekFilterProvider.");
  return context;
}
