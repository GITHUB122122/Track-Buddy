import Image from "next/image";
import Link from "next/link";

// The official Tripophile logo (public/images/brand/tripophile-logo.jpg, 1080 x 1080, white on black).
// It is only ever scaled (never stretched or cropped) and shown in a circle. The faint ring keeps
// the black disc visible on dark green backgrounds.
const MARK_SIZES = {
  // Website: 40px on phones, 48px from tablet up.
  default: "h-10 w-10 md:h-12 md:w-12",
  // Footer: 60px on phones, 80px from tablet up.
  footer: "h-[60px] w-[60px] md:h-20 md:w-20",
  // Admin sidebar and sign in.
  small: "h-10 w-10",
};
const SOURCES = { default: "(min-width: 768px) 48px, 40px", footer: "(min-width: 768px) 80px, 60px", small: "40px" };
// Wordmark size and logo-to-wordmark gap for each <Logo> size.
const LOCKUP = {
  default: { gap: "gap-2.5", text: "text-xl md:text-[22px]" },
  footer: { gap: "gap-3 md:gap-4", text: "text-[28px] md:text-[36px]" },
};

/** Logo image only (no link). */
export function LogoMark({ size = "default", priority = false, className = "" }) {
  return (
    <Image
      src="/images/brand/tripophile-logo.jpg"
      alt=""
      width={1080}
      height={1080}
      sizes={SOURCES[size]}
      priority={priority}
      className={`${MARK_SIZES[size]} shrink-0 rounded-full ring-1 ring-white/20 ${className}`}
    />
  );
}

/**
 * "Trip" + "ophile" wordmark in the site display font.
 * tone "light" (default) is for dark backgrounds: white "Trip". tone "dark" is for light
 * backgrounds: forest green "Trip". "ophile" stays brand yellow in both.
 */
export function Wordmark({ tone = "light", className = "text-xl md:text-[22px]" }) {
  return (
    <span
      className={`font-display font-semibold leading-none tracking-tight ${
        tone === "dark" ? "text-[#0F2A24]" : "text-white"
      } ${className}`}
    >
      Trip<em className="font-medium italic text-[#F2B441]">ophile</em>
    </span>
  );
}

// Shared site logo: circular mark + wordmark, linked home. compact (the header) loads the image eagerly
// and drops the wordmark from 1024px to 1279px, where the full desktop menu leaves no room for it.
// size "footer" is the larger footer lockup; every other instance uses "default".
export default function Logo({ compact = false, size = "default", tone = "light", onClick }) {
  const lockup = LOCKUP[size] ?? LOCKUP.default;
  return (
    <Link href="/" onClick={onClick} className={`group inline-flex shrink-0 items-center ${lockup.gap}`} aria-label="Tripophile home">
      <LogoMark size={LOCKUP[size] ? size : "default"} priority={compact} className="transition-transform duration-500 group-hover:rotate-[8deg]" />
      <Wordmark tone={tone} className={`${lockup.text} ${compact ? "lg:max-xl:hidden" : ""}`} />
    </Link>
  );
}
