"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PackageCard from "@/components/destinations/PackageCard";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll snap carousel shared by every package section. No autoplay, no duplicated cards. */
export default function PackageCarousel({ packages, label }) {
  const trackRef = useRef(null);
  const [view, setView] = useState({ pages: 1, page: 0, atStart: true, atEnd: true });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const scrollable = max > 2;
    const pages = scrollable ? Math.ceil(max / el.clientWidth - 0.05) + 1 : 1;
    const page = scrollable ? Math.round((el.scrollLeft / max) * (pages - 1)) : 0;
    const atStart = el.scrollLeft <= 2;
    const atEnd = el.scrollLeft >= max - 2;
    setView((v) =>
      v.pages === pages && v.page === page && v.atStart === atStart && v.atEnd === atEnd
        ? v
        : { pages, page, atStart, atEnd }
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      resizeObserver.disconnect();
    };
  }, [measure]);

  const behavior = () => (prefersReducedMotion() ? "auto" : "smooth");

  const step = (direction) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: behavior() });
  };

  const goTo = (page) => {
    const el = trackRef.current;
    if (!el || view.pages < 2) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (page / (view.pages - 1)) * max, behavior: behavior() });
  };

  const arrow =
    "grid h-11 w-11 place-items-center rounded-full border border-[#0F2A24]/15 bg-white text-[#0F2A24] shadow-sm transition-colors duration-[250ms] hover:border-[#0F2A24] hover:bg-[#0F2A24] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#0F2A24]/15 disabled:hover:bg-white disabled:hover:text-[#0F2A24]";

  return (
    <div className="mt-8">
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={`${label} packages`}
        className="-mx-5 -mb-3 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto scroll-smooth px-5 pt-2 pb-5 outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-[#F2B441] sm:mx-0 sm:scroll-pl-0 sm:px-0 motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {packages.map((pkg) => (
          <li
            key={pkg.id}
            className="w-[80%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3rem)/4)]"
          >
            <PackageCard pkg={pkg} />
          </li>
        ))}
      </ul>

      {view.pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={view.atStart}
            aria-label={`Previous ${label} packages`}
            className={arrow}
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>

          <div className="flex items-center">
            {Array.from({ length: view.pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show page ${i + 1} of ${view.pages}`}
                aria-current={i === view.page ? "true" : undefined}
                className="grid h-11 min-w-6 place-items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-[250ms] ${
                    i === view.page ? "w-7 bg-[#0F2A24]" : "w-2 bg-[#0F2A24]/25"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            disabled={view.atEnd}
            aria-label={`Next ${label} packages`}
            className={arrow}
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
