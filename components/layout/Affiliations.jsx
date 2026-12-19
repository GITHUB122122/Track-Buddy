import { Highlight } from "@/components/destinations/DestinationHeading";
import SafeImage from "@/components/destinations/SafeImage";

// Fewer logos than this sit in a still, centred row; more scroll continuously.
const SCROLL_FROM = 4;

function LogoTile({ logo, showStatus }) {
  return (
    <figure className="flex h-full w-40 flex-col items-center justify-center gap-2 rounded-2xl border border-[#0F2A24]/10 bg-white px-4 py-4 shadow-[0_10px_24px_-22px_rgba(15,42,36,0.5)] transition-colors duration-300 hover:border-[#F2B441] sm:w-48">
      <div className="relative h-11 w-full sm:h-12">
        <SafeImage src={logo.image} alt={logo.imageAlt || `${logo.organisation} logo`} fill sizes="192px" className="object-contain" />
      </div>
      <figcaption className="line-clamp-2 text-center text-xs leading-snug font-semibold text-[#0F2A24]/70">{logo.organisation}</figcaption>
      {logo.placeholder ? (
        <span className="rounded-full bg-[#F2B441]/20 px-2 py-0.5 text-[10px] font-semibold text-[#0F2A24]">Sample placeholder, local only</span>
      ) : showStatus && !logo.verified && (
        <span className="rounded-full bg-[#F2B441]/20 px-2 py-0.5 text-[10px] font-semibold text-[#0F2A24]">Not verified, hidden on the live site</span>
      )}
    </figure>
  );
}

/**
 * Recognitions and affiliations band shown above the footer. content: { heading, accent, logos: [{ organisation,
 * image, imageAlt, verified }] }. The list scrolls on its own, pauses on hover and becomes a still,
 * wrapped row when the visitor prefers reduced motion. Renders nothing without logos.
 */
export default function Affiliations({ content, showStatus = false }) {
  const logos = content?.logos ?? [];
  if (!logos.length) return null;
  const scrolls = logos.length >= SCROLL_FROM;
  const items = (copy) =>
    logos.map((logo, i) => (
      <li key={`${copy}-${i}`} className={`shrink-0 px-2 ${copy === "b" ? "motion-reduce:hidden" : ""}`} aria-hidden={copy === "b" || undefined}>
        <LogoTile logo={logo} showStatus={showStatus} />
      </li>
    ));

  return (
    <section aria-labelledby="affiliations-heading" className="border-t border-[#0F2A24]/10 bg-[#F7F9F6] py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="affiliations-heading" className="text-center font-display text-2xl leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-3xl">
          {content.heading}
          {content.accent && (
            <>
              {" "}
              <Highlight>{content.accent}</Highlight>
            </>
          )}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-12 rounded-full bg-[#F2B441]" />
      </div>

      {scrolls ? (
        <div className="mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:[mask-image:none]">
          {/* Two identical sets slide left by half their width, so the loop has no visible seam. */}
          <ul
            className="flex w-max animate-marquee items-stretch hover:[animation-play-state:paused] motion-reduce:mx-auto motion-reduce:w-full motion-reduce:max-w-7xl motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:px-3"
            style={{ animationDuration: `${Math.max(24, logos.length * 6)}s` }}
          >
            {items("a")}
            {items("b")}
          </ul>
        </div>
      ) : (
        <ul className="mx-auto mt-7 flex max-w-7xl flex-wrap items-stretch justify-center gap-y-4 px-3">{items("a")}</ul>
      )}
    </section>
  );
}
