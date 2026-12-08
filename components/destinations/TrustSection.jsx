import { destinationIcons as icons } from "@/components/destinations/icons";
import DestinationHeading from "@/components/destinations/DestinationHeading";

export default function TrustSection({ content }) {
  const headingId = `${content.id ?? "trust"}-heading`;

  return (
    <section aria-labelledby={headingId} className="border-y border-[#0F2A24]/8 bg-white py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <DestinationHeading id={headingId} title={content.title} subtitle={content.subtitle} />

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {content.points.map((point) => {
            const Icon = icons[point.icon];
            return (
              <li key={point.label} className="flex flex-col items-center text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl border border-[#F2B441]/60 bg-[#F7F9F6] text-[#0F2A24]">
                  {Icon && <Icon aria-hidden="true" strokeWidth={1.6} className="h-7 w-7" />}
                </span>
                <span className="mt-3 max-w-[11rem] text-sm leading-snug font-semibold text-[#0F2A24]">
                  {point.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
