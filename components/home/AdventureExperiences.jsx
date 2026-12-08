"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { experiences } from "@/data/site";

export default function AdventureExperiences() {
  const [active, setActive] = useState(0);
  const current = experiences[active];

  return (
    <section id="experiences" className="scroll-mt-24 bg-[#EAF1EC] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Ways to wander"
          title="Pick your kind of"
          accent="adventure."
          text="Five styles of travel, one standard of care. Hover or tap a style to see what it looks like on the ground."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Index list */}
          <ul className="border-t border-[#0F2A24]/15">
            {experiences.map((exp, i) => {
              const isActive = i === active;
              return (
                <li key={exp.title} className="border-b border-[#0F2A24]/15">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className={`font-display text-sm italic transition-colors ${isActive ? "text-[#2F7A55]" : "text-[#0F2A24]/35"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-display text-3xl tracking-tight transition-all duration-500 sm:text-4xl ${
                        isActive ? "translate-x-2 text-[#0F2A24]" : "text-[#0F2A24]/40 group-hover:text-[#0F2A24]/70"
                      }`}
                    >
                      {exp.title}
                    </span>
                    <ArrowRight
                      className={`h-6 w-6 shrink-0 transition-all duration-500 ${
                        isActive ? "translate-x-0 text-[#2F7A55] opacity-100" : "-translate-x-3 opacity-0"
                      }`}
                    />
                  </button>

                  {/* Mobile / tablet inline preview */}
                  <div className={`grid transition-all duration-500 lg:hidden ${isActive ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
                        <Image src={exp.image} alt={exp.title} fill sizes="100vw" className="object-cover" />
                      </div>
                      <p className="mt-4 leading-relaxed text-[#0F2A24]/70">{exp.text}</p>
                      <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#0F2A24]">
                        <Clock className="h-4 w-4 text-[#2F7A55]" /> {exp.meta}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop sticky preview */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#0F2A24]">
                {experiences.map((exp, i) => (
                  <Image
                    key={exp.title}
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="45vw"
                    className={`object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/90 via-[#0B1412]/10 to-transparent" />

                <div className="absolute inset-x-8 bottom-8 text-white">
                  <div className="mb-4 flex flex-wrap gap-2">
                    {current.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="max-w-md text-lg leading-relaxed text-white/85">{current.text}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <Clock className="h-4 w-4 text-[#F2B441]" /> {current.meta}
                    </span>
                    <Button href="#trips" size="sm">
                      See trips
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
