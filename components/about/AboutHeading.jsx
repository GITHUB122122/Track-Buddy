import { Highlight } from "@/components/destinations/DestinationHeading";

/**
 * About page section heading: optional eyebrow, bold title with a regular italic accent, optional text.
 * Uses the homepage heading scale (36px, 48px, 56px). Green accent on light, golden yellow on dark.
 */
export default function AboutHeading({ id, eyebrow, title, accent, text, dark = false, align = "left", className = "" }) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-4 inline-flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase ${
            dark ? "text-[#F2B441]" : "text-[#2F7A55]"
          }`}
        >
          <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-[#F2B441]" : "bg-[#2F7A55]"}`} />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] ${
          dark ? "text-[#F7F9F6]" : "text-[#0F2A24]"
        }`}
      >
        {title} {accent && <Highlight dark={dark}>{accent}</Highlight>}
      </h2>
      {text && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${centered ? "mx-auto max-w-xl" : ""} ${
            dark ? "text-[#F7F9F6]/70" : "text-[#0F2A24]/65"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
