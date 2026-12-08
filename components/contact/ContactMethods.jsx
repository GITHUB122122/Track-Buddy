import { contactIcons as icons } from "@/components/contact/icons";

export default function ContactMethods({ methods }) {
  return (
    <section aria-label="Ways to contact us" className="pt-10 pb-4 lg:pt-14">
      <ul className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 lg:grid-cols-3">
        {methods.map((method) => {
          const Icon = icons[method.icon];
          return (
            <li
              key={method.title}
              className="flex items-start gap-4 rounded-2xl border border-[#0F2A24]/8 bg-white p-5 shadow-[0_12px_30px_-26px_rgba(15,42,36,0.5)] transition-[box-shadow,transform] duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(15,42,36,0.5)]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#F2B441]/20 text-[#0F2A24]">
                {Icon && <Icon aria-hidden="true" strokeWidth={1.8} className="h-5 w-5" />}
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-[#0F2A24]">{method.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#0F2A24]/65">{method.text}</p>
                {method.href ? (
                  <a
                    href={method.href}
                    className="mt-2 inline-block text-[15px] font-semibold break-words text-[#2F7A55] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
                  >
                    {method.detail}
                  </a>
                ) : (
                  <p className="mt-2 text-[15px] font-semibold text-[#2F7A55]">{method.detail}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
