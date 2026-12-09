/* eslint-disable @next/next/no-img-element -- thumbnails may be local object URLs */

const hide = { sm: "hidden sm:table-cell", md: "hidden md:table-cell", lg: "hidden lg:table-cell", xl: "hidden xl:table-cell" };

/**
 * Compact admin table used by the dashboard and every management page.
 * columns: [{ key, label, render?(item), className?, hideBelow?: "sm" | "md" | "lg" | "xl" }]
 * actions?(item) renders the last cell. Rows fade in with a short stagger.
 */
export default function DataTable({ columns, rows, actions, caption, empty = "Nothing to show yet.", compact = false }) {
  const cell = compact ? "px-4 py-2.5" : "px-4 py-3";
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-[#0F2A24]/8 bg-[#F7F9F6] text-xs font-semibold text-[#0F2A24]/55">
            {columns.map((col) => (
              <th key={col.key} scope="col" className={`${cell} py-2.5 font-semibold whitespace-nowrap ${hide[col.hideBelow] ?? ""}`}>
                {col.label}
              </th>
            ))}
            {actions && (
              <th scope="col" className={`${cell} py-2.5 text-right`}>
                <span className="sr-only">Actions</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#0F2A24]/6">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-4 py-10 text-center text-sm text-[#0F2A24]/50">
                {empty}
              </td>
            </tr>
          ) : (
            rows.map((item, i) => (
              <tr
                key={item.id}
                className="animate-[admin-rise_0.35s_ease-out_both] transition-colors hover:bg-[#F7F9F6]/70 motion-reduce:animate-none"
                style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
              >
                {columns.map((col) => (
                  <td key={col.key} className={`${cell} align-middle text-[#0F2A24]/75 ${hide[col.hideBelow] ?? ""} ${col.className ?? ""}`}>
                    {col.render ? col.render(item) : item[col.key]}
                  </td>
                ))}
                {actions && <td className={`${cell} text-right whitespace-nowrap`}>{actions(item)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/** Rounded thumbnail; shows a soft placeholder when there is no image. */
export function Thumb({ src, alt = "", round = false, size = "md" }) {
  const dims = round ? "h-11 w-11 rounded-full" : `${{ sm: "h-9 w-9", md: "h-11 w-14", lg: "h-14 w-20" }[size]} rounded-lg`;
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-[#0F2A24]/8 ${dims}`}>
      {src && <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
    </span>
  );
}

/** Thumbnail, title, optional label chip and a one line description: the main cell of content tables. */
export function TitleCell({ image, title, description, chip, round }) {
  return (
    <div className="flex min-w-[220px] items-center gap-3">
      <Thumb src={image?.url ?? image} alt="" round={round} />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold text-[#0F2A24]">
          <span className="line-clamp-1">{title || "Untitled"}</span>
          {chip && <SampleChip label={chip} />}
        </p>
        {description && <p className="mt-0.5 line-clamp-1 max-w-[46ch] text-xs text-[#0F2A24]/55">{description}</p>}
      </div>
    </div>
  );
}

/** Marks placeholder or fictional content. */
export function SampleChip({ label }) {
  return (
    <span title="Placeholder or demo content, not verified business data" className="shrink-0 rounded-full border border-dashed border-[#0F2A24]/25 px-1.5 py-px text-[10px] font-semibold tracking-wide text-[#0F2A24]/55 uppercase">
      {label}
    </span>
  );
}
