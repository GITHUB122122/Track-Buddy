import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { stories } from "@/data/site";

export default function TravelStories() {
  const [lead, ...rest] = stories;

  return (
    <section id="journal" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The TrackBuddy journal"
          title="Read before"
          accent="you lace up."
          text="Training plans, packing lists and honest notes from our trek leaders."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Link href="#" className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[32px] p-7 sm:min-h-[520px] sm:p-10">
            <Image
              src={lead.image}
              alt={lead.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/90 via-[#0B1412]/20 to-transparent" />
            <div className="relative text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2B441]">
                {lead.category} · {lead.read}
              </p>
              <h3 className="mt-3 max-w-lg font-display text-3xl leading-tight sm:text-4xl">{lead.title}</h3>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Read story
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </span>
            </div>
          </Link>

          <div className="grid gap-6">
            {rest.map((s) => (
              <Link
                key={s.title}
                href="#"
                className="group grid grid-cols-[120px_1fr] items-center gap-5 rounded-[28px] border border-[#0F2A24]/10 bg-white p-4 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(15,42,36,0.35)] sm:grid-cols-[200px_1fr] sm:gap-7"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl sm:aspect-[4/3.4]">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="pr-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7A55]">{s.category}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug text-[#0F2A24] sm:text-2xl">{s.title}</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm text-[#0F2A24]/55">
                    {s.read}
                    <ArrowUpRight className="h-4 w-4 transition-all group-hover:rotate-45 group-hover:text-[#2F7A55]" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
