"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CalendarDays, Clock, Heart, Mountain, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import { formatINR, hasPrice } from "@/data/site";
import { MONTHS, filterHomeTreks } from "@/lib/content/homeView";

const INITIAL_COUNT = 8;

function TripCard({ trip, saved, onSave }) {
  const off = trip.originalPrice ? Math.round(((trip.originalPrice - trip.price) / trip.originalPrice) * 100) : 0;
  const hasRating = trip.rating != null && trip.reviewCount != null;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[#0F2A24]">
        <SafeImage
          src={trip.image}
          alt={trip.imageAlt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/80 via-transparent to-[#0B1412]/20" />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between">
          {trip.tag ? (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F2A24] backdrop-blur">
              {trip.tag}
            </span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onSave}
            aria-label={saved ? `Remove ${trip.title} from saved` : `Save ${trip.title}`}
            aria-pressed={saved}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0F2A24]"
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-[#F2B441] text-[#F2B441]" : ""}`} />
          </button>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 text-xs font-semibold text-white">
          {trip.duration && (
            <span className="flex items-center gap-1.5 rounded-full bg-[#0B1412]/50 px-3 py-1.5 backdrop-blur-md">
              <Clock className="h-3.5 w-3.5 text-[#F2B441]" /> {trip.duration}
            </span>
          )}
          {trip.altitude && (
            <span className="flex items-center gap-1.5 rounded-full bg-[#0B1412]/50 px-3 py-1.5 backdrop-blur-md">
              <Mountain className="h-3.5 w-3.5 text-[#F2B441]" /> {trip.altitude}
            </span>
          )}
          {trip.nextDeparture && (
            <span className="flex items-center gap-1.5 rounded-full bg-[#0B1412]/50 px-3 py-1.5 backdrop-blur-md">
              <CalendarDays className="h-3.5 w-3.5 text-[#F2B441]" /> {trip.nextDeparture.date}
              {trip.nextDeparture.availability === "Filling Fast" && <span className="text-[#F2B441]">· Filling fast</span>}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.15em] text-[#0F2A24]/50">
          <span>{trip.region}</span>
          {hasRating && (
            <span className="flex items-center gap-1 normal-case tracking-normal text-[#0F2A24]/70">
              <Star className="h-3.5 w-3.5 fill-[#F2B441] text-[#F2B441]" />
              {trip.rating} <span className="text-[#0F2A24]/40">({trip.reviewCount})</span>
            </span>
          )}
        </div>
        <h3 className="mt-2 font-display text-2xl leading-tight text-[#0F2A24]">
          <Link href={trip.href} className="transition-colors hover:text-[#2F7A55]">
            {trip.title}
          </Link>
        </h3>
        <p className="mt-1 mb-5 min-h-5 text-sm text-[#0F2A24]/55">{trip.difficulty && `Difficulty · ${trip.difficulty}`}</p>

        <div className="mt-auto flex items-end justify-between border-t border-[#0F2A24]/10 pt-4">
          <div>
            {off > 0 && (
              <p className="text-xs text-[#0F2A24]/50">
                <span className="line-through">{formatINR(trip.originalPrice)}</span>
                <span className="ml-2 font-bold text-[#2F7A55]">{off}% off</span>
              </p>
            )}
            <p className="font-display text-2xl font-semibold text-[#0F2A24]">
              {hasPrice(trip.price) ? (
                <>
                  {formatINR(trip.price)}
                  <span className="font-sans text-xs font-medium text-[#0F2A24]/50"> / person{trip.priceIndicative ? " (indicative)" : ""}</span>
                </>
              ) : (
                <span className="text-lg">{formatINR(trip.price)}</span>
              )}
            </p>
          </div>
          <Link
            href={trip.href}
            aria-label={`View ${trip.title}`}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#0F2A24] text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24]"
          >
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Updates the search filters in the address without reloading; the hero search writes the same ones. */
function setFilter(name, value) {
  const params = new URLSearchParams(window.location.search);
  if (value) params.set(name, value);
  else params.delete(name);
  const query = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
}

/** Published treks from MongoDB, filtered by the tabs and the hero search (?region, ?month, ?style). */
export default function FeaturedTrips({ treks = [], styles = [], regions = [] }) {
  const params = useSearchParams();
  const [saved, setSaved] = useState([]);
  const [showAll, setShowAll] = useState(false);

  if (!treks.length) return null;

  const region = params.get("region") ?? "";
  const month = params.get("month") ?? "";
  const style = params.get("style") ?? "";
  const list = filterHomeTreks(treks, { region, month, style });
  const shown = showAll ? list : list.slice(0, INITIAL_COUNT);
  const tabs = [{ value: "", label: "All" }, ...styles];
  const regionName = regions.find((r) => r.value === region)?.label;
  const monthName = MONTHS[Number(month)];
  const searchSummary = [regionName && `in ${regionName}`, month !== "" && monthName && `for ${monthName}`].filter(Boolean).join(" ");

  const toggleSave = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const clearSearch = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setShowAll(false);
  };

  return (
    <section id="trips" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured trails"
            title="Treks people"
            accent="come back for."
            text="From two day ridge camps to eleven day base camp journeys, every route is scouted, rated and led by our own team."
          />
          <div role="tablist" aria-label="Filter trips" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
            {tabs.map((tab) => (
              <button
                key={tab.value || "all"}
                role="tab"
                aria-selected={style === tab.value}
                onClick={() => setFilter("style", tab.value)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  style === tab.value
                    ? "bg-[#0F2A24] text-white shadow-lg"
                    : "border border-[#0F2A24]/15 text-[#0F2A24]/70 hover:border-[#0F2A24] hover:text-[#0F2A24]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {searchSummary && (
          <p className="mt-8 text-sm text-[#0F2A24]/70" role="status">
            {list.length} {list.length === 1 ? "trek" : "treks"} {searchSummary}.{" "}
            <button type="button" onClick={clearSearch} className="font-semibold text-[#2F7A55] underline-offset-4 hover:underline">
              Clear search
            </button>
          </p>
        )}

        {list.length ? (
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {shown.map((trip) => (
              <TripCard key={trip.id} trip={trip} saved={saved.includes(trip.id)} onSave={() => toggleSave(trip.id)} />
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-[28px] border border-[#0F2A24]/10 bg-white px-6 py-12 text-center text-[#0F2A24]/70" role="status">
            No treks match this search yet.{" "}
            <button type="button" onClick={clearSearch} className="font-semibold text-[#2F7A55] underline-offset-4 hover:underline">
              See every trek
            </button>
          </p>
        )}

        {list.length > INITIAL_COUNT && !showAll && (
          <div className="mt-14 flex justify-center">
            <Button type="button" variant="outlineDark" size="lg" onClick={() => setShowAll(true)}>
              View all {list.length} treks <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
