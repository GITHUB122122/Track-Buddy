import { destinationIcons as icons } from "@/components/destinations/icons";

/**
 * Compact overview strip shown below the hero.
 * content: { id, label, items: [{ icon, label, value }] } — any number of items.
 */
export default function DestinationQuickFacts({ content }) {
  const items = content.items ?? [];
  if (items.length === 0) return null;

  const desktopCols = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3" }[items.length] ?? "lg:grid-cols-4";

  return (
    <section aria-label={content.label ?? "Quick facts"} className="pt-8 pb-2 lg:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl
          className={`grid grid-cols-2 overflow-hidden rounded-2xl border border-[#0F2A24]/8 bg-white shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)] ${desktopCols}`}
        >
          {items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <div
                key={item.label}
                className="-mt-px -ml-px flex flex-col gap-3 border-t border-l border-[#0F2A24]/8 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#F2B441]/60 bg-[#F7F9F6] text-[#0F2A24]">
                  {Icon && <Icon aria-hidden="true" strokeWidth={1.7} className="h-5 w-5" />}
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium text-[#0F2A24]/55">{item.label}</dt>
                  <dd className="mt-0.5 text-sm leading-snug font-semibold text-[#0F2A24] sm:text-[15px]">{item.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
