import { CalendarDays, Clock, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { departures, formatINR } from "@/data/site";

export default function UpcomingDepartures() {
  return (
    <section id="departures" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Fixed departures"
            title="Next on the"
            accent="trail."
            text="Join a fixed group departure. Solo travellers welcome, every batch capped at fourteen."
          />
          <p className="flex items-center gap-2 text-sm text-[#0F2A24]/60">
            <CalendarDays className="h-4 w-4 text-[#2F7A55]" />
            Updated daily · seats confirmed instantly
          </p>
        </div>

        <ul className="mt-12 space-y-4">
          {departures.map((d) => {
            const filled = ((d.total - d.seats) / d.total) * 100;
            const low = d.seats <= 4;
            return (
              <li
                key={`${d.trip}-${d.date}`}
                className="group grid items-center gap-5 rounded-[28px] border border-[#0F2A24]/10 bg-white p-5 transition-all duration-500 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(15,42,36,0.35)] sm:p-6 md:grid-cols-[auto_1.6fr_1fr_auto] md:gap-8"
              >
                <div className="flex items-center gap-5 md:contents">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-[#0F2A24] text-center text-white transition-colors duration-500 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24]">
                    <span>
                      <span className="block font-display text-3xl leading-none">{d.date}</span>
                      <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B441] group-hover:text-[#0F2A24]">
                        {d.month}
                      </span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl leading-tight text-[#0F2A24] sm:text-2xl">{d.trip}</h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#0F2A24]/55">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> {d.region}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {d.days}
                      </span>
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className={low ? "text-[#0F2A24] font-bold" : "text-[#0F2A24]/70"}>
                      {d.seats} of {d.total} seats left
                    </span>
                    {low && <span className="rounded-full bg-[#F2B441] px-2 py-0.5 text-[#0F2A24]">Filling fast</span>}
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#0F2A24]/10">
                    <div
                      className={`h-full rounded-full ${low ? "bg-[#F2B441]" : "bg-[#0F2A24]"}`}
                      style={{ width: `${filled}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 md:justify-end">
                  <p className="text-right">
                    <span className="block text-xs text-[#0F2A24]/50">from</span>
                    <span className="font-display text-2xl font-semibold text-[#0F2A24]">{formatINR(d.price)}</span>
                  </p>
                  <Button href="#plan" variant="dark" size="sm">
                    Book seat
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
