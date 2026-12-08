import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { destinations, formatINR } from "@/data/site";

export default function PopularDestinations() {
  return (
    <section id="destinations" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Destinations"
            title="Six ranges,"
            accent="endless trails."
            text="From the oak forests of Garhwal to the monasteries of Bhutan. Pick a region and we'll match you with the right trail."
          />
          <Link
            href="#trips"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-[#0F2A24] md:self-auto"
          >
            <span className="border-b border-[#0F2A24] pb-0.5 transition-colors group-hover:border-[#2F7A55] group-hover:text-[#2F7A55]">
              See every region
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45 group-hover:text-[#2F7A55]" />
          </Link>
        </div>

        <div className="mt-12 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[260px] md:grid-cols-4">
          {destinations.map((d, i) => (
            <Link
              key={d.name}
              href="#trips"
              className={`group relative overflow-hidden rounded-[28px] bg-[#0F2A24] ${d.span}`}
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/85 via-[#0B1412]/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

              <span className="absolute left-5 top-5 font-display text-sm text-white/70 italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="absolute right-5 top-5 grid h-11 w-11 -translate-y-2 place-items-center rounded-full bg-white text-[#0F2A24] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24] group-hover:opacity-100">
                <ArrowUpRight className="h-5 w-5" />
              </span>

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <h3 className={`font-display leading-none ${i === 0 ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{d.name}</h3>
                  <p className="mt-2 text-sm text-white/70">{d.trips} trips</p>
                </div>
                <p className="text-right text-xs text-white/60">
                  from
                  <span className="block font-display text-lg text-[#F2B441]">{formatINR(d.from)}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
