export default function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "left",
  dark = false,
  className = "",
}) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] ${
            dark ? "text-[#F2B441]" : "text-[#2F7A55]"
          }`}
        >
          <span className={`h-px w-8 ${dark ? "bg-[#F2B441]" : "bg-[#2F7A55]"}`} />
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl lg:text-[3.5rem] ${
          dark ? "text-[#F7F9F6]" : "text-[#0F2A24]"
        }`}
      >
        {title} {accent && <em className={`font-normal italic ${dark ? "text-[#F2B441]" : "text-[#2F7A55]"}`}>{accent}</em>}
      </h2>
      {text && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? "text-[#F7F9F6]/70" : "text-[#0F2A24]/65"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
