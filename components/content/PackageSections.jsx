import { Check, X } from "lucide-react";
import DestinationHeading from "@/components/destinations/DestinationHeading";

// Package sections shared by trek pages (TrekDetailPage) and destination pages (sectionRegistry).

const filled = (text) => typeof text === "string" && text.trim() !== "";
const rows = (items = []) => (items ?? []).filter((item) => filled(item?.text));

/** content: { id, title, items: [{ _id, text }] } */
export function HighlightsSection({ content }) {
  const items = rows(content.items);
  if (!items.length) return null;
  const headingId = `${content.id ?? "highlights"}-heading`;
  return (
    <section aria-labelledby={headingId} className="py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} />
        <ul className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2">
          {items.map((h, i) => (
            <li key={h._id ?? i} className="flex gap-3 rounded-2xl border border-[#0F2A24]/8 bg-white p-4 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F2B441]/25 text-[#0F2A24]">
                <Check aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="text-[15px] leading-relaxed text-[#0F2A24]/80">{h.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** content: { id, title, note?, inclusions: [{ _id, text }], exclusions: [{ _id, text }] } */
export function InclusionsSection({ content }) {
  const groups = [
    { title: "Included", items: rows(content.inclusions), Icon: Check, tone: "bg-[#2F7A55]/12 text-[#2F7A55]" },
    { title: "Not included", items: rows(content.exclusions), Icon: X, tone: "bg-[#B42318]/10 text-[#B42318]" },
  ].filter((group) => group.items.length > 0);
  if (!groups.length) return null;
  const headingId = `${content.id ?? "inclusions"}-heading`;
  return (
    <section aria-labelledby={headingId} className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} />
        {filled(content.note) && (
          <p className="mx-auto mt-4 w-fit rounded-full bg-[#F2B441]/20 px-4 py-1.5 text-center text-xs font-semibold text-[#0F2A24]">{content.note}</p>
        )}
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
          {groups.map(({ title, items, Icon, tone }) => (
            <div key={title} className="rounded-2xl border border-[#0F2A24]/8 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(15,42,36,0.45)]">
              <h3 className="text-lg font-bold text-[#0F2A24]">{title}</h3>
              <ul className="mt-4 space-y-3">
                {items.map((item, i) => (
                  <li key={item._id ?? i} className="flex gap-3 text-[15px] leading-relaxed text-[#0F2A24]/75">
                    <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${tone}`}>
                      <Icon aria-hidden="true" className="h-3 w-3" />
                    </span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Note shown on sample itineraries and inclusions until the client confirms them. */
export const PROVISIONAL_NOTE = "Sample plan for illustration, provisional until confirmed";
