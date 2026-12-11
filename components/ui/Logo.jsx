import Link from "next/link";

// compact: the slimmer mark used by the redesigned header (6px corners). The footer keeps the original.
export default function Logo({ light = true, compact = false, onClick }) {
  return (
    <Link href="/" onClick={onClick} className="group inline-flex items-center gap-2.5" aria-label="Tripophile home">
      <span
        className={`grid place-items-center bg-[#F2B441] transition-transform duration-500 group-hover:rotate-[8deg] ${
          compact ? "h-9 w-9 rounded-[6px]" : "h-10 w-10 rounded-xl"
        }`}
      >
        <svg viewBox="0 0 32 32" className={compact ? "h-[22px] w-[22px]" : "h-6 w-6"} aria-hidden="true">
          <path d="M3 25 L13 9 L18 17 L21 13 L29 25 Z" fill="#0F2A24" />
          <path d="M13 9 L15.5 13 L13.8 12.4 L12 14 L10.9 12.4 Z" fill="#F7F9F6" />
        </svg>
      </span>
      <span
        className={`font-display font-semibold tracking-tight ${compact ? "text-[22px]" : "text-2xl"} ${
          light ? "text-white" : "text-[#0F2A24]"
        }`}
      >
        Trip<em className={`italic text-[#F2B441] ${compact ? "font-medium" : "font-normal"}`}>ophile</em>
      </span>
    </Link>
  );
}
