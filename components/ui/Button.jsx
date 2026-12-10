import Link from "next/link";

// Only two brand colours: green (#0F2A24) and yellow (#F2B441).
// Each variant gets a fill that slides in from left to right on hover.
const variants = {
  primary: {
    base: "bg-[#F2B441] text-[#0F2A24] hover:text-[#F2B441]",
    fill: "bg-[#0F2A24]",
  },
  // Golden pill that turns forest green with white text and icons on hover (card calls to action).
  cta: {
    base: "bg-[#F2B441] text-[#0F2A24] hover:text-white",
    fill: "bg-[#0F2A24]",
  },
  dark: {
    base: "bg-[#0F2A24] text-white hover:text-[#0F2A24]",
    fill: "bg-[#F2B441]",
  },
  light: {
    base: "bg-white text-[#0F2A24] hover:text-[#F2B441]",
    fill: "bg-[#0F2A24]",
  },
  outline: {
    base: "border border-white/40 text-white hover:border-[#F2B441] hover:text-[#0F2A24]",
    fill: "bg-[#F2B441]",
  },
  outlineDark: {
    base: "border border-[#0F2A24]/25 text-[#0F2A24] hover:border-[#0F2A24] hover:text-[#F2B441]",
    fill: "bg-[#0F2A24]",
  },
};

const sizes = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

/**
 * Pill button with a green/yellow fill that slides in from left to right on hover.
 * Renders a Next.js <Link> when `href` is given, otherwise a <button>.
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const v = variants[variant] ?? variants.primary;
  // The fill uses the named group "btn", so it only reacts to hovering the button itself. A plain
  // group-hover would also fire when a surrounding card (also a "group") is hovered, sliding the fill
  // in while the text keeps its default colour, which made the label invisible.
  const classes = `group group/btn relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] ${v.base} ${sizes[size]} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 ${v.fill}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {inner}
    </button>
  );
}
