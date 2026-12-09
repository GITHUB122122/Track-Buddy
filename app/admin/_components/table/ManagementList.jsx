"use client";

import { useMemo, useState } from "react";
import { Info, Search } from "lucide-react";
import DataTable from "@/app/admin/_components/table/DataTable";
import Pagination from "@/app/admin/_components/Pagination";

const selectClass =
  "h-9 rounded-lg border border-[#0F2A24]/15 bg-white px-3 text-sm text-[#0F2A24] outline-none focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15";

/**
 * Management page frame: heading with total count, primary action, search, filters, table (or a
 * custom renderer, e.g. a media grid) and pagination. Items arrive already sorted.
 */
export default function ManagementList({
  title,
  description,
  noun = "items",
  items,
  searchKeys = [],
  filters = [],
  columns,
  actions,
  primaryAction,
  pageSize = 8,
  renderItems,
  empty,
  note,
}) {
  const [query, setQuery] = useState("");
  const [filterValues, setFilterValues] = useState({});
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (!q || searchKeys.some((key) => String(item[key] ?? "").toLowerCase().includes(q))) &&
        Object.entries(filterValues).every(([key, value]) => !value || String(item[key]) === value)
    );
  }, [items, query, filterValues, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize);
  const filtering = query.trim() || Object.values(filterValues).some(Boolean);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-[#0F2A24]">
            {title}
            <span className="rounded-full bg-[#0F2A24]/6 px-2.5 py-0.5 text-sm font-semibold text-[#0F2A24]/65" aria-label={`${items.length} ${noun} in total`}>
              {items.length}
            </span>
          </h1>
          {description && <p className="mt-1 text-sm text-[#0F2A24]/60">{description}</p>}
        </div>
        {primaryAction}
      </div>

      <section aria-label={`${title} list`} className="overflow-hidden rounded-xl border border-[#0F2A24]/8 bg-white shadow-[0_1px_2px_rgba(15,42,36,0.04)]">
        <div className="flex flex-col gap-3 border-b border-[#0F2A24]/8 p-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block md:w-72">
            <span className="sr-only">Search {title.toLowerCase()}</span>
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={`Search ${title.toLowerCase()}`}
              className={`${selectClass} w-full pl-9`}
            />
          </label>
          {filters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <select
                  key={f.key}
                  aria-label={`Filter by ${f.key}`}
                  value={filterValues[f.key] ?? ""}
                  onChange={(e) => {
                    setFilterValues((v) => ({ ...v, [f.key]: e.target.value }));
                    setPage(1);
                  }}
                  className={selectClass}
                >
                  <option value="">{f.label}</option>
                  {f.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          )}
        </div>

        {renderItems ? (
          visible.length ? (
            renderItems(visible)
          ) : (
            <p className="px-4 py-12 text-center text-sm text-[#0F2A24]/50">{filtering ? `No ${noun} match your search.` : empty}</p>
          )
        ) : (
          <DataTable caption={title} columns={columns} rows={visible} actions={actions} empty={filtering ? `No ${noun} match your search or filters.` : empty} />
        )}

        <Pagination page={current} pageCount={pageCount} total={filtered.length} pageSize={pageSize} onChange={setPage} />
      </section>

      <p className="mt-3 flex items-start gap-1.5 text-xs text-[#0F2A24]/50">
        <Info aria-hidden="true" className="mt-px h-3.5 w-3.5 shrink-0" />
        {note ?? "Changes made here are temporary: they last until this tab is refreshed and are not saved to a database or shown on the public website yet."}
      </p>
    </>
  );
}
