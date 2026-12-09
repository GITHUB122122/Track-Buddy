"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, UserRound } from "lucide-react";
import SafeImage from "@/components/destinations/SafeImage";

const INTERVAL = 5000;
const SWIPE_DISTANCE = 50;
const showDemoTag = process.env.NODE_ENV !== "production";

/**
 * Single-member showcase carousel: one profile at a time, infinite loop, 5 second autoplay.
 * Autoplay pauses on hover, keyboard focus and via the pause button, and starts paused when the
 * visitor prefers reduced motion. members: [{ id, name, image, designation, biography, experience }]
 */
export default function TeamCarousel({ members, label = "Our trek leaders" }) {
  const count = members.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStart = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
  }, []);

  const go = useCallback(
    (next, dir) => {
      setDirection(dir);
      setIndex(((next % count) + count) % count);
    },
    [count]
  );
  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  const playing = count > 1 && !userPaused && !hovered && !focused;

  // A fresh timer per slide, so manual navigation restarts the 5 second count.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(next, INTERVAL);
    return () => clearTimeout(timer);
  }, [playing, next]);

  if (!count) return null;

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") (e.preventDefault(), next());
    if (e.key === "ArrowLeft") (e.preventDefault(), prev());
  };

  // Only keyboard focus pauses autoplay; a mouse click on a control should not.
  const onFocus = (e) => {
    if (e.target.matches(":focus-visible")) setFocused(true);
  };
  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  };

  const onTouchStart = (e) => (touchStart.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE) (dx < 0 ? next : prev)();
  };

  const arrow =
    "grid h-11 w-11 place-items-center rounded-full border border-[#0F2A24]/15 bg-white text-[#0F2A24] transition-colors hover:border-[#0F2A24] hover:bg-[#0F2A24] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <div
        className="grid touch-pan-y overflow-hidden rounded-[28px] border border-[#0F2A24]/10 bg-white shadow-[0_24px_60px_-40px_rgba(15,42,36,0.55)]"
        aria-live={playing ? "off" : "polite"}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {members.map((member, i) => {
          const active = i === index;
          return (
            <article
              key={member.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={`col-start-1 row-start-1 grid transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:grid-cols-[2fr_3fr] ${
                active ? "z-10 translate-x-0 opacity-100" : `pointer-events-none opacity-0 ${direction > 0 ? "translate-x-8" : "-translate-x-8"}`
              }`}
            >
              <div className="relative aspect-[4/3] bg-[#0F2A24] md:aspect-auto md:min-h-[440px]">
                {member.image ? (
                  <SafeImage src={member.image} alt={member.name} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="flex flex-col items-center gap-3 text-white/40">
                      <UserRound aria-hidden="true" className="h-16 w-16" strokeWidth={1.2} />
                      <span className="text-xs font-semibold tracking-[0.2em] uppercase">Photo coming soon</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
                {showDemoTag && member.isDemo && (
                  <p className="mb-3 self-start rounded-full border border-[#0F2A24]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#0F2A24]/50 uppercase">
                    Demo profile
                  </p>
                )}
                <p className="text-xs font-bold tracking-[0.25em] text-[#2F7A55] uppercase">{member.designation}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-4xl">{member.name}</h3>
                <p className="mt-5 text-[15px] leading-relaxed text-[#0F2A24]/70 sm:text-base">{member.biography}</p>
                {member.experience && (
                  <p className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-[#F2B441]/15 px-4 py-2 text-sm font-semibold text-[#0F2A24]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F2B441]" />
                    {member.experience} of experience
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="font-display text-sm font-semibold text-[#0F2A24] tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-[#0F2A24]/40"> / {String(count).padStart(2, "0")}</span>
            </p>
            <div className="flex items-center gap-2">
              {members.map((member, i) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => go(i, i >= index ? 1 : -1)}
                  aria-label={`Show team member ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  className="grid h-6 place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-[#0F2A24]" : "w-2 bg-[#0F2A24]/20 hover:bg-[#0F2A24]/40"}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? "Start autoplay" : "Pause autoplay"} className={arrow}>
              {userPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
            </button>
            <button type="button" onClick={prev} aria-label="Previous team member" className={arrow}>
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button type="button" onClick={next} aria-label="Next team member" className={arrow}>
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
