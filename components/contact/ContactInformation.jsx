import SectionHeading from "@/components/ui/SectionHeading";
import { contactIcons as icons } from "@/components/contact/icons";

export default function ContactInformation({ content }) {
  return (
    <div>
      <SectionHeading eyebrow={content.eyebrow} title={content.title} accent={content.accent} text={content.text} />

      <dl className="mt-9 space-y-5">
        {content.rows.map((row) => {
          const Icon = icons[row.icon];
          return (
            <div key={row.label} className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#F2B441]/60 bg-white text-[#0F2A24]">
                {Icon && <Icon aria-hidden="true" strokeWidth={1.8} className="h-5 w-5" />}
              </span>
              <div className="min-w-0 pt-0.5">
                <dt className="text-xs font-semibold tracking-wide text-[#0F2A24]/55">{row.label}</dt>
                <dd className="mt-0.5 text-base font-semibold break-words text-[#0F2A24]">
                  {row.href ? (
                    <a
                      href={row.href}
                      className="underline-offset-4 hover:text-[#2F7A55] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
