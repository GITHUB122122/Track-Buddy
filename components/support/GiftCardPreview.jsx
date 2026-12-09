import Logo from "@/components/ui/Logo";

/** Decorative branded gift card preview. card: { eyebrow, title, accent, caption } */
export default function GiftCardPreview({ card }) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="relative aspect-[1.586] overflow-hidden rounded-[22px] bg-[#0F2A24] p-6 text-white shadow-[0_30px_60px_-30px_rgba(15,42,36,0.8)] sm:p-8">
        {/* Contour-line texture */}
        <svg aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 text-white/[0.07]" viewBox="0 0 200 200" fill="none" stroke="currentColor">
          {[20, 35, 50, 65, 80, 95].map((r) => (
            <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.8" />
          ))}
        </svg>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-[#F2B441]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <Logo />
            <span className="rounded-full border border-[#F2B441]/50 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F2B441] uppercase">
              {card.eyebrow}
            </span>
          </div>
          <p className="font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
            {card.title} <em className="font-normal italic text-[#F2B441]">{card.accent}</em>
          </p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs tracking-wider text-[#0F2A24]/50 uppercase">{card.caption}</figcaption>
    </figure>
  );
}
