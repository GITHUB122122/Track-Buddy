import Link from "next/link";

export default function Logo({ light = true, onClick }) {
  return (
    <Link href="/" onClick={onClick} className="group inline-flex items-center gap-2.5" aria-label="Tripophile home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#F2B441] transition-transform duration-500 group-hover:rotate-[8deg]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path d="M3 25 L13 9 L18 17 L21 13 L29 25 Z" fill="#0F2A24" />
          <path d="M13 9 L15.5 13 L13.8 12.4 L12 14 L10.9 12.4 Z" fill="#F7F9F6" />
        </svg>
      </span>
      <span
        className={`font-display text-2xl font-semibold tracking-tight ${
          light ? "text-white" : "text-[#0F2A24]"
        }`}
      >
        Trip<em className="font-normal italic text-[#F2B441]">ophile</em>
      </span>
    </Link>
  );
}
