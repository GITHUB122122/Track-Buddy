import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** items: [{ label, href? }]; the last item is the current page. */
export default function Breadcrumb({ items, dark = false, className = "" }) {
  const muted = dark ? "text-white/60" : "text-[#0F2A24]/55";
  const hover = dark ? "hover:text-[#F2B441]" : "hover:text-[#2F7A55]";
  const current = dark ? "text-white" : "text-[#0F2A24]";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${muted}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? `font-medium ${current}` : ""}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`transition-colors ${hover}`}>
                  {item.label}
                </Link>
              )}
              {!last && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
