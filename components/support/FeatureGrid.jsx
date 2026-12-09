import { supportIcons } from "@/components/support/icons";

/** Compact grid of icon cards. items: [{ icon, title, text }]; columns: 3 or 4 on desktop. */
export default function FeatureGrid({ items, columns = 3, className = "" }) {
  const cols = columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid gap-5 ${cols} ${className}`}>
      {items.map((item) => {
        const Icon = supportIcons[item.icon];
        return (
          <li
            key={item.title}
            className="rounded-2xl border border-[#0F2A24]/10 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {Icon && (
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0F2A24] text-[#F2B441]">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
              </span>
            )}
            <h3 className="mt-4 font-display text-lg leading-snug font-semibold text-[#0F2A24]">{item.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#0F2A24]/65">{item.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
