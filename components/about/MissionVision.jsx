import AboutHeading from "@/components/about/AboutHeading";
import { aboutIcons } from "@/components/about/icons";

export default function MissionVision({ content }) {
  return (
    <section aria-labelledby="mission-vision-heading" className="pb-16 sm:pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <AboutHeading id="mission-vision-heading" title={content.title} accent={content.accent} />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {content.cards.map(({ icon, title, text }) => {
            const Icon = aboutIcons[icon];
            return (
              <article
                key={title}
                className="group rounded-[20px] border border-[#0F2A24]/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#2F7A55]/30 hover:shadow-[0_30px_60px_-40px_rgba(15,42,36,0.45)] sm:p-9"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#F2B441]/20 text-[#0F2A24] transition-colors duration-500 group-hover:bg-[#F2B441]">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0F2A24] sm:text-[1.75rem]">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#0F2A24]/65 sm:text-lg">{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
