import Link from "next/link";

const variants = {
  primary: "bg-[#0F2A24] text-white hover:bg-[#1a3d35]",
  accent: "bg-[#F2B441] text-[#0F2A24] hover:bg-[#e5a52f]",
  secondary: "border border-[#0F2A24]/15 bg-white text-[#0F2A24] hover:border-[#0F2A24]/30 hover:bg-[#F7F9F6]",
  danger: "bg-[#B42318] text-white hover:bg-[#9a1d14]",
  ghost: "text-[#0F2A24]/70 hover:bg-[#0F2A24]/5 hover:text-[#0F2A24]",
};

/** Compact admin button. Renders a Link when href is given. */
export default function AdminButton({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
