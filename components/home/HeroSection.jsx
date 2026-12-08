"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, CalendarDays, Compass, MapPin, Mountain, Search, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { images } from "@/data/site";

const fields = [
  {
    name: "where",
    label: "Where to?",
    icon: MapPin,
    options: ["Anywhere in the Himalaya", "Uttarakhand", "Himachal Pradesh", "Kashmir", "Ladakh", "Nepal", "Bhutan"],
  },
  {
    name: "when",
    label: "When?",
    icon: CalendarDays,
    options: ["Any month", "December", "January", "February", "March", "April", "May", "June"],
  },
  {
    name: "style",
    label: "Trip style",
    icon: Compass,
    options: ["All styles", "Treks", "Expeditions", "Weekend", "International"],
  },
];

export default function HeroSection() {
  const [values, setValues] = useState({ where: fields[0].options[0], when: fields[1].options[0], style: fields[2].options[0] });

  const onSubmit = (e) => {
    e.preventDefault();
    document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative">
      <div className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0F2A24] pb-40 pt-32 sm:pb-44 lg:items-center lg:pb-36">
        <Image src={images.hero} alt="Sunrise over a Himalayan ridge" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0B1412]/55 to-[#0B1412]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/80 via-transparent to-[#0B1412]/40" />

        <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="animate-fade-up">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
              <Mountain className="h-4 w-4 text-[#F2B441]" />
              Small group Himalayan adventures
            </p>
            <h1 className="font-display text-5xl leading-[0.98] font-medium tracking-tight text-white sm:text-6xl md:text-7xl xl:text-[5.75rem]">
              Walk where the <br className="hidden sm:block" />
              <em className="font-normal italic text-[#F2B441]">maps go quiet.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Handpicked trails, certified leaders and groups capped at fourteen. Every TrackBuddy trek is planned
              like an expedition, and feels like a trip with old friends.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#trips" size="lg">
                Explore treks
              </Button>
              <Button href="#experiences" variant="outline" size="lg">
                How we travel
              </Button>
            </div>
          </div>

          {/* Floating next-departure card */}
          <div className="hidden justify-end lg:flex">
            <div className="w-full max-w-xs animate-fade-up rounded-3xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-xl [animation-delay:200ms]">
              <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={images.snowRidge} alt="Snow trail on Kedarkantha" fill sizes="320px" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#F2B441] text-[#0F2A24] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                  4 seats left
                </span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B441]">Next departure · 12 Dec</p>
              <p className="mt-1 font-display text-2xl">Kedarkantha Winter Trek</p>
              <div className="mt-3 flex items-center justify-between text-sm text-white/75">
                <span>6D / 5N · 12,500 ft</span>
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-[#F2B441] text-[#F2B441]" /> 4.9
                </span>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#trips"
          aria-label="Scroll to trips"
          className="absolute bottom-44 right-8 hidden h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-[#F2B441] hover:text-[#F2B441] xl:grid"
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>

      {/* Search bar overlapping the hero edge */}
      <div className="relative z-10 mx-auto -mt-28 max-w-6xl px-5 sm:px-8">
        <form
          onSubmit={onSubmit}
          className="grid gap-2 rounded-[28px] bg-white p-3 shadow-[0_40px_80px_-40px_rgba(15,42,36,0.55)] md:grid-cols-[1fr_1fr_1fr_auto] md:gap-0 md:rounded-full md:p-2"
        >
          {fields.map(({ name, label, icon: Icon, options }, i) => (
            <label
              key={name}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-[#F7F9F6] md:rounded-full md:px-6 ${
                i > 0 ? "md:border-l md:border-[#0F2A24]/10" : ""
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F7F9F6] text-[#0F2A24]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F2A24]/50">{label}</span>
                <select
                  value={values[name]}
                  onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
                  className="w-full cursor-pointer truncate bg-transparent text-sm font-semibold text-[#0F2A24] outline-none"
                >
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </span>
            </label>
          ))}
          <Button type="submit" variant="dark" size="lg" className="md:ml-2">
            <Search className="h-4 w-4" />
            Find my trek
          </Button>
        </form>
      </div>
    </section>
  );
}
