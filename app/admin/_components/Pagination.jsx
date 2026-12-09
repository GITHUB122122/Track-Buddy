import { ChevronLeft, ChevronRight } from "lucide-react";

/** Page controls with a "Showing x to y of z" summary. */
export default function Pagination({ page, pageCount, total, pageSize, onChange }) {
  if (!total) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const btn =
    "grid h-8 min-w-8 place-items-center rounded-lg px-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#F2B441]";

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2A24]/8 px-4 py-3 text-sm text-[#0F2A24]/60">
      <p>
        Showing <span className="font-semibold text-[#0F2A24]">{from}</span> to <span className="font-semibold text-[#0F2A24]">{to}</span> of{" "}
        <span className="font-semibold text-[#0F2A24]">{total}</span>
      </p>
      {pageCount > 1 && (
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page" className={`${btn} hover:bg-[#0F2A24]/5`}>
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-current={n === page ? "page" : undefined}
              className={`${btn} ${n === page ? "bg-[#0F2A24] text-white" : "text-[#0F2A24] hover:bg-[#0F2A24]/5"}`}
            >
              {n}
            </button>
          ))}
          <button type="button" onClick={() => onChange(page + 1)} disabled={page === pageCount} aria-label="Next page" className={`${btn} hover:bg-[#0F2A24]/5`}>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
