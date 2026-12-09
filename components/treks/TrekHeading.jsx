import DestinationHeading from "@/components/destinations/DestinationHeading";

/**
 * Centered section heading with an optional eyebrow, using the destination heading scale.
 * `title` is { lead, highlight, tail }; `dark` styles it for dark backgrounds.
 */
export default function TrekHeading({ id, eyebrow, title, subtitle, dark = false, className = "" }) {
  return (
    <div className={className}>
      {eyebrow && (
        <p
          className={`mb-4 flex items-center justify-center gap-3 text-xs font-bold tracking-[0.25em] uppercase ${
            dark ? "text-[#F2B441]" : "text-[#2F7A55]"
          }`}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          {eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-current" />
        </p>
      )}
      <DestinationHeading id={id} title={title} subtitle={subtitle} dark={dark} />
    </div>
  );
}
