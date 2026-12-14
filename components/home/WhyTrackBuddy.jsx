import Image from "next/image";
import { Headset, HeartPulse, Leaf, ShieldCheck, Soup, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { features, images, stats } from "@/data/site";

const icons = { ShieldCheck, Users, HeartPulse, Leaf, Soup, Headset };

export default function WhyTrackBuddy() {
  return (
    <section id="why" className="relative overflow-hidden bg-[#0F2A24] py-20 text-[#F7F9F6] sm:py-28">
      {/* Contour-line texture */}
      <svg aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[700px] w-[700px] text-white/[0.04]" viewBox="0 0 200 200" fill="none" stroke="currentColor">
        {[20, 35, 50, 65, 80, 95].map((r) => (
          <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.6" />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <SectionHeading
              dark
              eyebrow="Why Tripophile"
              title="Planned like an expedition."
              accent="Felt like a friendship."
              text="We started as four trek leaders who were tired of crowded campsites and rushed itineraries. Today we still run every batch the same way: fewer people, better planning, more time to look up."
            />

            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#0F2A24] p-6">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{s.label}</dt>
                  <dd className="mt-2 font-display text-4xl font-medium text-[#F2B441] sm:text-5xl">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <Button href="/contact" size="lg">
                Talk to a trek leader
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:col-span-2">
              <Image src={images.hikers} alt="A Tripophile group on the trail" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A24] via-[#0F2A24]/10 to-transparent" />
              <p className="absolute bottom-5 left-6 right-6 font-display text-xl leading-snug text-white italic sm:text-2xl">
                “Fourteen trekkers. Two leaders. One unhurried trail.”
              </p>
            </div>

            {features.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <div
                  key={title}
                  className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#F2B441]/40 hover:bg-white/[0.06]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F2B441]/15 text-[#F2B441] transition-colors duration-500 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
