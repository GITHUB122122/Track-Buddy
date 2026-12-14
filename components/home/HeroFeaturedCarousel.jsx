"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPin, Mountain, Star } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";

const INTERVAL_MS = 5000;
const SWIPE_PX = 40;

/**
 * Homepage hero card: one published trek or destination at a time (slides come from
 * lib/content/heroFeatured.js). Auto advances every `interval` ms (admin setting, default 5 seconds), pauses on hover, focus or a hidden
 * tab, and stays still when the visitor prefers reduced motion. The frame never changes size.
 */
export default function HeroFeaturedCarousel({ slides = [], interval = INTERVAL_MS }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef(null);
  const count = slides.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Pause while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Keep the index valid when the number of published items changes.
  useEffect(() => {
    if (index >= count) setIndex(0);
  }, [count, index]);

  const go = useCallback((next) => setIndex(((next % count) + count) % count), [count]);

  // One timer per slide, so a manual change restarts the 5 second wait.
  useEffect(() => {
    if (count < 2 || paused || reduced) return;
    const timer = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(timer);
  }, [index, count, paused, reduced, go, interval]);

  if (!count) return null;

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
    setPaused(true);
  };
  const onTouchEnd = (e) => {
    const start = touchX.current;
    touchX.current = null;
    setPaused(false);
    if (start == null || count < 2) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) >= SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
  };

  const motion = reduced ? "" : "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured treks and destinations"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="w-full max-w-xs touch-pan-y rounded-3xl border border-white/15 bg-white/10 p-5 text-white backdrop-blur-xl"
    >
      <div className="overflow-hidden">
        <div className={`flex transition-transform ${motion}`} style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <Link
                key={slide.id}
                href={slide.href}
                aria-hidden={!active}
                tabIndex={active ? 0 : -1}
                aria-roledescription="slide"
                aria-label={`${slide.title}, ${i + 1} of ${count}`}
                className={`group/slide block w-full shrink-0 rounded-2xl transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B441] ${motion} ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#0F2A24]/60">
                  <SafeImage
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="280px"
                    loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-700 group-hover/slide:scale-105 motion-reduce:transition-none"
                  />
                  {slide.badge && (
                    <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full bg-[#F2B441] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F2A24]">
                      {slide.badge}
                    </span>
                  )}
                </div>
                {/* Fixed height text block: long titles clamp instead of resizing the card. */}
                <div className="mt-4 h-[92px]">
                  <p className="truncate text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B441]">{slide.eyebrow}</p>
                  <p className="mt-1 line-clamp-1 font-display text-2xl">{slide.title}</p>
                  {slide.kind === "destination" && slide.summary && !slide.meta.length ? (
                    <p className="mt-2 line-clamp-2 text-sm text-white/75">{slide.summary}</p>
                  ) : (
                    <div className="mt-3 flex items-center justify-between gap-3 text-sm text-white/75">
                      <span className="flex min-w-0 items-center gap-1.5 truncate">
                        {slide.kind === "destination" ? (
                          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B441]" />
                        ) : (
                          slide.meta.length > 0 && <Mountain aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B441]" />
                        )}
                        <span className="truncate">{slide.meta.length ? slide.meta.join(" · ") : slide.kind === "trek" ? "View trek details" : "Explore destination"}</span>
                      </span>
                      {slide.rating && (
                        <span className="flex shrink-0 items-center gap-1">
                          <Star aria-hidden="true" className="h-4 w-4 fill-[#F2B441] text-[#F2B441]" />
                          <span className="sr-only">Rated</span> {slide.rating}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {count > 1 && (
        <div className="mt-1 flex items-center justify-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${slide.title}`}
              aria-current={i === index ? "true" : undefined}
              className="group/dot grid h-6 cursor-pointer place-items-center px-0.5 focus-visible:outline-2 focus-visible:outline-[#F2B441]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  i === index ? "w-5 bg-[#F2B441]" : "w-1.5 bg-white/40 group-hover/dot:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
