/**
 * Accent phrase in a heading: regular italic, matching the homepage headings.
 * Green on light backgrounds, golden yellow on dark ones.
 */
export function Highlight({ children, dark = false }) {
  return <em className={`font-normal italic ${dark ? "text-[#F2B441]" : "text-[#2F7A55]"}`}>{children}</em>;
}

/**
 * Centered section heading using the homepage heading scale (36px, 48px, 56px).
 * `title` is { lead, highlight, tail }; `dark` styles it for dark section backgrounds.
 */
export default function DestinationHeading({ id, title, subtitle, dark = false, className = "" }) {
  return (
    <div className={`mx-auto max-w-5xl text-center ${className}`}>
      <h2
        id={id}
        className={`font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] ${
          dark ? "text-[#F7F9F6]" : "text-[#0F2A24]"
        }`}
      >
        {title.lead}
        {title.highlight && <Highlight dark={dark}>{title.highlight}</Highlight>}
        {title.tail}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
            dark ? "text-[#F7F9F6]/70" : "text-[#0F2A24]/65"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
