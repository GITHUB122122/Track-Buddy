"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";

/** Desktop mega-menu: opens on hover, click or keyboard; closes on Escape or outside click. */
// Panel size by column count and whether a featured card is shown (menus without one stay compact).
const LAYOUTS = {
  "3-feature": { width: "w-[720px]", grid: "grid-cols-[1fr_1fr_1fr_200px]" },
  "3-plain": { width: "w-[560px]", grid: "grid-cols-3" },
  "2-feature": { width: "w-[640px]", grid: "grid-cols-[1fr_1fr_220px]" },
  "1-feature": { width: "w-[460px]", grid: "grid-cols-[1fr_220px]" },
  "2-plain": { width: "w-[420px]", grid: "grid-cols-2" },
  "1-plain": { width: "w-[240px]", grid: "grid-cols-1" },
};

export default function Dropdown({ item }) {
  const layout = LAYOUTS[`${Math.min(Math.max(item.columns.length, 1), 3)}-${item.feature ? "feature" : "plain"}`];
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);

  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div ref={wrapRef} className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-[14.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B441] ${
          open ? "text-[#F2B441]" : "text-white/90 hover:text-white"
        }`}
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={`h-3.5 w-3.5 opacity-70 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute left-1/2 top-full ${layout.width} -translate-x-1/2 pt-4 transition-all duration-300 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className={`grid ${layout.grid} gap-6 rounded-[10px] border border-[#0F2A24]/5 bg-[#F7F9F6] p-6 shadow-[0_30px_80px_-30px_rgba(15,42,36,0.55)]`}>
          {item.columns.map((col) => (
            <div key={col.title}>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7A55]">{col.title}</p>
              <ul className="max-h-72 space-y-1 overflow-y-auto overscroll-contain">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group/link flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm text-[#0F2A24]/80 transition-colors hover:bg-white hover:text-[#0F2A24]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover/link:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {item.feature && (
            <Link
              href={item.feature.href}
              onClick={() => setOpen(false)}
              className="group/feat relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-md p-4"
            >
              <Image
                src={item.feature.image}
                unoptimized={item.feature.image.startsWith("/api/media/")}
                alt=""
                fill
                sizes="220px"
                className="object-cover transition-transform duration-700 group-hover/feat:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0F2A24] via-[#0F2A24]/30 to-transparent" />
              <span className="relative">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2B441]">Featured</span>
                <span className="block font-display text-lg leading-tight text-white">{item.feature.title}</span>
                <span className="mt-1 block text-xs text-white/70">{item.feature.text}</span>
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
