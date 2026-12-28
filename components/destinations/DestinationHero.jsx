"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import { formatINR, splitAccent } from "@/utils/formatters";

const DEFAULT_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD = 50;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (callback) => {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

// ctaHref: where the slide buttons lead (the page's enquiry form on destination pages).
export default function DestinationHero({ slides, heading, label, intervalMs = DEFAULT_INTERVAL_MS, ctaHref = null }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  // Slide photos are requested for the current and the next slide (and kept once shown), not all at
  // once on page load, where hidden slides would compete with the first photo.
  const shown = useRef(new Set());
  shown.current.add(index);
  const needsPhoto = (i) => shown.current.has(i) || i === (index + 1) % count;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const pointerStart = useRef(null);

  const autoplay = !hovered && !focused && !reducedMotion && count > 1;

  const go = useCallback((next) => setIndex(((next % count) + count) % count), [count]);

  useEffect(() => {
    if (!autoplay) return undefined;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearTimeout(timer);
  }, [autoplay, index, count, intervalMs]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse") return;
    pointerStart.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (pointerStart.current == null) return;
    const dx = e.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(index + (dx < 0 ? 1 : -1));
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  };

  const arrow =
    "grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 hover:border-[#F2B441] hover:bg-[#F2B441] hover:text-[#0F2A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (pointerStart.current = null)}
      className="relative touch-pan-y overflow-hidden bg-[#0F2A24]"
    >
      {heading && <h1 className="sr-only">{heading}</h1>}

      {/* All slides share one grid cell, so the hero is as tall as its tallest slide and nothing is clipped. */}
      <div aria-live={autoplay ? "off" : "polite"} className="grid">
        {slides.map((slide, i) => {
          const active = i === index;
          const parts = splitAccent(slide.heading, slide.accent);
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={`relative col-start-1 row-start-1 transition-opacity duration-700 ease-out ${
                active ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
            >
              {needsPhoto(i) && (
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  className={`object-cover transition-transform duration-[6000ms] ease-out ${active ? "scale-100" : "scale-105"}`}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1412]/90 via-[#0B1412]/55 to-[#0B1412]/10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/70 via-transparent to-[#0B1412]/45" />

              <div className="relative mx-auto flex h-full min-h-[560px] max-w-7xl items-center px-5 pt-28 pb-24 sm:px-8 md:min-h-[620px] lg:min-h-[660px] lg:pt-32 lg:pb-28">
                <div
                  className={`max-w-4xl transition-all duration-700 ease-out ${
                    active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <h2 className="font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance text-white sm:text-6xl md:text-7xl xl:text-[5.75rem]">
                    {parts ? (
                      <>
                        {parts.before}
                        <em className="font-normal italic text-[#F2B441]">{parts.accent}</em>
                        {parts.after}
                      </>
                    ) : (
                      slide.heading
                    )}
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                    {slide.description}
                  </p>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-white">
                    <span className="text-sm font-medium text-white/80">Starting from</span>
                    <span className="text-[28px] leading-none font-bold text-[#F2B441] sm:text-[34px]">
                      {formatINR(slide.price)}
                    </span>
                    <s className="text-base text-white/55">
                      <span className="sr-only">Original price </span>
                      {formatINR(slide.originalPrice)}
                    </s>
                  </p>
                  <Button {...(ctaHref ? { href: ctaHref } : { type: "button" })} size="md" className="mt-7">
                    {slide.cta}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-4 z-20 lg:bottom-6">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
            <div className="flex items-center" role="group" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1}: ${slide.heading}`}
                  aria-current={i === index ? "true" : undefined}
                  className="grid h-11 min-w-6 place-items-center px-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      i === index ? "w-8 bg-[#F2B441]" : "w-3 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className={arrow}>
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className={arrow}>
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
