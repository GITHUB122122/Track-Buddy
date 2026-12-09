import Link from "next/link";

const base =
  "grid h-8 w-8 place-items-center rounded-lg text-[#0F2A24]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B441] disabled:pointer-events-none disabled:opacity-30";
const tones = {
  default: "hover:bg-[#0F2A24]/6 hover:text-[#0F2A24]",
  success: "hover:bg-[#2F7A55]/10 hover:text-[#2F7A55]",
  danger: "hover:bg-[#B42318]/8 hover:text-[#B42318]",
};

/**
 * Icon buttons for a table row. Each action: { label, icon, onClick?, href?, external?, tone?, disabled? }.
 * External links open in a new tab. Labels are used for screen readers and tooltips.
 */
export default function RowActions({ actions }) {
  return (
    <div className="inline-flex items-center justify-end gap-0.5">
      {actions.filter(Boolean).map(({ label, icon: Icon, onClick, href, external, tone = "default", disabled }) => {
        const className = `${base} ${tones[tone]}`;
        const content = <Icon aria-hidden="true" className="h-4 w-4" />;
        if (href && external) {
          return (
            <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} title={label} className={className}>
              {content}
            </a>
          );
        }
        if (href) {
          return (
            <Link key={label} href={href} aria-label={label} title={label} className={className}>
              {content}
            </Link>
          );
        }
        return (
          <button key={label} type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className={className}>
            {content}
          </button>
        );
      })}
    </div>
  );
}
