"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { images } from "@/data/site";

/** Homepage testimonials: approved reviews from the admin ({ name, quote, trip }), newest first. */
export default function Testimonials({ items: testimonials = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const go = (dir) => setIndex((i) => (i + dir + total) % total);

  useEffect(() => {
    if (paused || total < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => clearInterval(id);
  }, [paused, total]);

  if (total === 0) return null;
  const t = testimonials[index % total];
  const initials = t.name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <section
      aria-label="Trekker stories"
      className="relative overflow-hidden bg-[#0B1412] py-20 text-white sm:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Image src={images.starryPeaks} alt="" fill sizes="100vw" className="object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1412] via-[#0B1412]/70 to-[#0B1412]" />

      <div className="relative mx-auto mb-14 flex max-w-7xl flex-col items-start gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:mb-16">
        <h2 className="max-w-2xl font-display lg:max-w-none text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
          What our travelers <em className="font-normal italic text-[#F2B441]">are saying.</em>
        </h2>
        <Button href="/reviews" size="lg" className="shrink-0">
          Read All Reviews
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Button>
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#F2B441]">
            <span className="h-px w-8 bg-[#F2B441]" />
            From the trail
          </p>
          <p className="font-display text-7xl font-medium text-white sm:text-8xl">4.9</p>
          <div className="mt-3 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[#F2B441] text-[#F2B441]" />
            ))}
          </div>
          <p className="mt-4 max-w-xs text-white/60">Average rating from 2,100+ verified trekker reviews across all our trails.</p>

          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="grid h-14 w-14 place-items-center rounded-full border border-white/20 transition-colors hover:border-[#F2B441] hover:bg-[#F2B441] hover:text-[#0F2A24]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="grid h-14 w-14 place-items-center rounded-full border border-white/20 transition-colors hover:border-[#F2B441] hover:bg-[#F2B441] hover:text-[#0F2A24]"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
            <span className="ml-3 font-display text-lg text-white/50">
              <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        <figure key={index} className="animate-fade-up" aria-live="polite">
          <Quote className="h-12 w-12 fill-[#F2B441] text-[#F2B441]" />
          <blockquote className="mt-6 font-display text-2xl leading-snug font-light sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]">
            {t.quote}
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#F2B441] font-display text-lg font-semibold text-[#0F2A24]">
              {initials}
            </span>
            <span>
              <span className="block font-semibold">{t.name}</span>
              <span className="block text-sm text-white/55">{t.trip}</span>
            </span>
          </figcaption>

          <div className="mt-10 flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-12 bg-[#F2B441]" : "w-6 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
