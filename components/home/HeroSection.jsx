"use client";

import { useState } from "react";
import SafeImage from "@/components/destinations/SafeImage";
import { ArrowRight, CalendarDays, Compass, MapPin, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import CustomSelect from "@/components/ui/CustomSelect";
import HeroFeaturedCarousel from "@/components/home/HeroFeaturedCarousel";
import { images } from "@/data/site";
import { MONTHS } from "@/lib/content/homeView";

// Search fields. Destinations and trip styles are the regions and trail categories of published treks;
// each option label maps to the value written to the address (?region, ?month, ?style).
function searchFields({ regions = [], styles = [] }) {
  return [
    { name: "region", label: "Destination", icon: MapPin, options: [{ value: "", label: "Anywhere in the Himalaya" }, ...regions] },
    { name: "month", label: "Month", icon: CalendarDays, options: [{ value: "", label: "Any month" }, ...MONTHS.map((m, i) => ({ value: String(i), label: m }))] },
    { name: "style", label: "Trip style", icon: Compass, options: [{ value: "", label: "All Experiences" }, ...styles] },
  ];
}

// Hero text, image and buttons come from the admin Homepage page (defaults: the original content).
const DEFAULT_HERO = {
  eyebrow: "Small group Himalayan adventures",
  headingLead: "Walk where the",
  headingRest: "maps go",
  accent: "quiet.",
  description:
    "Handpicked trails, certified leaders and groups capped at fourteen. Every Tripophile trek is planned like an expedition, and feels like a trip with old friends.",
  primaryLabel: "Explore treks",
  primaryHref: "#trips",
  secondaryLabel: "How we travel",
  secondaryHref: "#why",
};

export default function HeroSection({ featured = [], search = {}, hero = DEFAULT_HERO, announcement = null, carouselSeconds = 5 }) {
  const fields = searchFields(search);
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, f.options[0].label])));

  // Find my trek: the trek list (#trips) reads the filters from the address and shows matching treks.
  const onSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const field of fields) {
      const value = field.options.find((o) => o.label === values[field.name])?.value;
      if (value) params.set(field.name, value);
    }
    const query = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
    document.getElementById("trips")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#0F2A24]">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0F2A24] pt-21 pb-40 md:pb-14 lg:min-h-[max(680px,calc(100svh-44px))]">
        <SafeImage
          src={hero.image || images.himalayaRange}
          alt={hero.imageAlt || "Snow covered Himalayan range under evening cloud"}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        {/* One light scrim for the text column, a soft top fade for the header and a short bottom fade.
            Small screens get an even tint because the text spans the full width there. */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#081411]/45 lg:bg-transparent" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(8,20,17,0.62)_0%,rgba(8,20,17,0.38)_38%,rgba(8,20,17,0)_68%)] lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-[linear-gradient(180deg,rgba(8,20,17,0.35),rgba(8,20,17,0))]" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,20,17,0.45)_0%,rgba(8,20,17,0)_26%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="animate-fade-up self-center py-10 lg:col-span-7 lg:pb-24">
            {announcement && (
              <p className="mb-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[13px] text-white backdrop-blur-md">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F2B441]" />
                {announcement.text}
                {announcement.href && (
                  <a href={announcement.href} className="font-semibold text-[#F2B441] underline-offset-4 hover:underline">
                    {announcement.linkLabel || "Learn more"}
                  </a>
                )}
              </p>
            )}
            {hero.eyebrow && (
              <p className="flex items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-white/85">
                <span aria-hidden="true" className="h-px w-8 bg-[#F2B441]" />
                {hero.eyebrow}
              </p>
            )}
            <h1 className="mt-6 text-[44px] font-semibold! leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px]">
              {hero.headingLead} {hero.headingRest && <br className="hidden sm:block" />}
              {hero.headingRest} {hero.accent && <span className="text-[#F2B441]">{hero.accent}</span>}
            </h1>
            {hero.description && <p className="mt-6 max-w-[500px] text-base leading-[1.7] text-white/90 sm:text-[17.5px]">{hero.description}</p>}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={hero.primaryHref} size="hero" shape="square">
                {hero.primaryLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.4} />
              </Button>
              {hero.secondaryLabel && hero.secondaryHref && (
                <Button href={hero.secondaryHref} variant="outline" size="hero" shape="square">
                  {hero.secondaryLabel}
                </Button>
              )}
            </div>
          </div>

          {/* Featured carousel: published treks and destinations from MongoDB, chosen in the admin */}
          {featured.length > 0 && (
            <div className="hidden animate-fade-up justify-end self-end pb-12 [animation-delay:200ms] lg:col-span-5 lg:flex">
              <HeroFeaturedCarousel slides={featured} interval={carouselSeconds * 1000} />
            </div>
          )}
        </div>
      </div>

      {/* Search bar on the hero edge */}
      <div className="relative z-20 mx-auto -mt-28 max-w-7xl px-5 sm:px-8 md:-mt-11 md:pb-6 lg:pb-8">
        <form
          onSubmit={onSubmit}
          className="grid gap-1 rounded-[20px] bg-white p-2.5 shadow-[0_30px_60px_-30px_rgba(8,20,17,0.45)] ring-1 ring-[#0F2A24]/5 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-0 md:p-0"
        >
          {fields.map(({ name, label, icon, options }, i) => (
            <CustomSelect
              key={name}
              name={name}
              label={label}
              icon={icon}
              options={options.map((o) => o.label)}
              value={values[name]}
              onChange={(value) => setValues((v) => ({ ...v, [name]: value }))}
              className={
                i > 0
                  ? "md:before:absolute md:before:inset-y-5 md:before:left-0 md:before:w-px md:before:bg-[#0F2A24]/10"
                  : ""
              }
              triggerClassName={`rounded-xl px-4 py-3 transition-colors hover:bg-[#F7F9F6] md:h-22 md:rounded-none md:px-7 ${
                i === 0 ? "md:rounded-l-[20px]" : ""
              }`}
            />
          ))}
          <div className="md:p-3 md:pl-2">
            <Button type="submit" variant="dark" size="search" shape="square" className="w-full">
              <Search aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2.2} />
              Find my trek
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
