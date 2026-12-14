import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { formatINR } from "@/data/site";

const BADGES = {
  "Filling Fast": "bg-[#F2B441] text-[#0F2A24]",
  "Sold Out": "bg-[#0F2A24] text-white",
  Cancelled: "bg-[#B42318]/10 text-[#B42318]",
};

/**
 * Fixed departures from the admin Departures section (lib/content/homeView.js homeDepartures).
 * Seats and availability come from the saved capacity and bookings; with no upcoming departures the
 * section is hidden.
 */
export default function UpcomingDepartures({ departures = [] }) {
  if (!departures.length) return null;
  return (
    <section id="departures" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Fixed departures"
            title="Next on the"
            accent="trail."
            text="Join a fixed group departure. Solo travellers welcome."
          />
          <p className="flex items-center gap-2 text-sm text-[#0F2A24]/60">
            <CalendarDays className="h-4 w-4 text-[#2F7A55]" />
            Seats left as confirmed by our team
          </p>
        </div>

        <ul className="mt-12 space-y-4">
          {departures.map((d) => {
            const total = d.total || 0;
            const filled = total ? ((total - d.seats) / total) * 100 : 100;
            const low = d.availability === "Filling Fast";
            const closed = !d.bookable;
            return (
              <li
                key={d.id}
                className="group grid items-center gap-5 rounded-[28px] border border-[#0F2A24]/10 bg-white p-5 transition-all duration-500 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(15,42,36,0.35)] sm:p-6 md:grid-cols-[auto_1.6fr_1fr_auto] md:gap-8"
              >
                <div className="flex items-center gap-5 md:contents">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-[#0F2A24] text-center text-white transition-colors duration-500 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24]">
                    <span>
                      <span className="block font-display text-3xl leading-none">{d.day}</span>
                      <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B441] group-hover:text-[#0F2A24]">
                        {d.month}
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl leading-tight text-[#0F2A24] sm:text-2xl">
                      {d.href ? (
                        <Link href={d.href} className="transition-colors hover:text-[#2F7A55]">
                          {d.trip}
                        </Link>
                      ) : (
                        d.trip
                      )}
                    </h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#0F2A24]/55">
                      {d.region && (
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> {d.region}
                        </span>
                      )}
                      {d.days && (
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" /> {d.days}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                    <span className={low ? "font-bold text-[#0F2A24]" : "text-[#0F2A24]/70"}>
                      {d.availability === "Cancelled" ? "Departure cancelled" : `${d.seats} of ${total} seats left`}
                    </span>
                    {BADGES[d.availability] && <span className={`rounded-full px-2 py-0.5 ${BADGES[d.availability]}`}>{d.availability}</span>}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#0F2A24]/10">
                    <div
                      className={`h-full rounded-full ${low ? "bg-[#F2B441]" : "bg-[#0F2A24]"} ${d.availability === "Cancelled" ? "opacity-30" : ""}`}
                      style={{ width: `${filled}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <p className="text-right">
                    <span className="block text-xs text-[#0F2A24]/50">
                      {d.originalPrice ? <s>{formatINR(d.originalPrice)}</s> : "per person"}
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#0F2A24]">{formatINR(d.price)}</span>
                  </p>
                  {closed ? (
                    <span className="inline-flex min-w-[108px] justify-center rounded-full border border-[#0F2A24]/15 px-4 py-2 text-sm font-semibold text-[#0F2A24]/50">
                      {d.availability}
                    </span>
                  ) : (
                    <Button href={d.enquireHref} variant="dark" size="sm">
                      Book seat
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
