import { destinationIcons as icons } from "@/components/destinations/icons";
import TrekHeading from "@/components/treks/TrekHeading";

/**
 * Compact dark green feature section. The destination "features" component is a light, six column
 * layout with a button, so this dark four card version is separate and leaves that one untouched.
 * content: { id, eyebrow, title, description, features: [{ icon, title, text }] }
 */
export default function WhyTrekWithUs({ content }) {
  const headingId = `${content.id}-heading`;

  return (
    <section
      id={content.id}
      aria-labelledby={headingId}
      className="relative mt-4 overflow-hidden bg-[#0F2A24] py-14 text-[#F7F9F6] lg:py-20"
    >
      {/* Contour-line texture, as on the homepage */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[620px] w-[620px] text-white/[0.04]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
      >
        {[20, 35, 50, 65, 80, 95].map((r) => (
          <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.6" />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <TrekHeading id={headingId} dark eyebrow={content.eyebrow} title={content.title} subtitle={content.description} />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {content.features.map((feature) => {
            const Icon = icons[feature.icon];
            return (
              <li
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-[#F2B441]/40 hover:bg-white/[0.07]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#F2B441]/45 text-[#F2B441]">
                  {Icon && <Icon aria-hidden="true" strokeWidth={1.7} className="h-6 w-6" />}
                </span>
                <h3 className="mt-5 text-lg leading-snug font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F7F9F6]/65">{feature.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
