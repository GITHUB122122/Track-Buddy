import SafeImage from "@/components/destinations/SafeImage";
import AboutHeading from "@/components/about/AboutHeading";
import { aboutIcons } from "@/components/about/icons";

export default function TravelPhilosophy({ content }) {
  const [primary, secondary] = content.images;

  return (
    <section
      aria-labelledby="travel-philosophy-heading"
      className="relative overflow-hidden bg-[#0F2A24] py-16 text-[#F7F9F6] sm:py-20 lg:py-28"
    >
      {/* Contour-line texture, as on the homepage */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 h-[700px] w-[700px] text-white/[0.04]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
      >
        {[20, 35, 50, 65, 80, 95].map((r) => (
          <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.6" />
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <AboutHeading id="travel-philosophy-heading" dark eyebrow={content.eyebrow} title={content.title} accent={content.accent} />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F7F9F6]/70 sm:text-lg">
            {content.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-10 space-y-6">
            {content.features.map(({ icon, title, text }) => {
              const Icon = aboutIcons[icon];
              return (
                <li key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#F2B441]/35 text-[#F2B441]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#F7F9F6]/65 sm:text-[0.95rem]">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Two complementary photos, the second offset on larger screens */}
        <div className="grid grid-cols-5 gap-4">
          <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-3xl">
            <SafeImage
              src={primary.src}
              alt={primary.alt}
              fill
              sizes="(min-width: 1280px) 360px, (min-width: 1024px) 30vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 mt-12 aspect-[3/5] overflow-hidden rounded-3xl sm:mt-20">
            <SafeImage
              src={secondary.src}
              alt={secondary.alt}
              fill
              sizes="(min-width: 1280px) 240px, (min-width: 1024px) 20vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
