import AboutHeading from "@/components/about/AboutHeading";
import { aboutIcons } from "@/components/about/icons";

export default function CoreValues({ content }) {
  return (
    <section aria-labelledby="core-values-heading" className="border-t border-[#0F2A24]/[0.06] bg-white/60 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AboutHeading
          id="core-values-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          accent={content.accent}
          text={content.text}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {content.items.map(({ icon, title, text }) => {
            const Icon = aboutIcons[icon];
            return (
              <li
                key={title}
                className="group h-full rounded-[18px] border border-[#0F2A24]/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#2F7A55]/30 hover:shadow-[0_30px_60px_-40px_rgba(15,42,36,0.45)] sm:p-7"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0F2A24] text-[#F2B441] transition-colors duration-500 group-hover:bg-[#F2B441] group-hover:text-[#0F2A24]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#0F2A24]">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#0F2A24]/65">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
