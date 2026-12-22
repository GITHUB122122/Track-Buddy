import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import SocialIcons from "@/components/ui/SocialIcons";
import { contact as defaultContact, footerLinks as defaultFooterLinks } from "@/data/site";

const DEFAULT_TEXT = "Small group Himalayan treks, snow expeditions and road trips, led by people who call the mountains home.";

/** Text and link groups come from the admin Header & Footer page; contact and social links from Settings. */
export default function Footer({
  contact = defaultContact,
  social = {},
  links: footerLinks = defaultFooterLinks,
  text = DEFAULT_TEXT,
  copyright = "Tripophile Adventures. All rights reserved.",
  credit = "Crafted for the trail · Dehradun, India",
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0B1412] text-[#F7F9F6]">
      {/* Oversized wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[15vw] leading-none font-semibold text-white/[0.03]"
      >
        Tripophile
      </p>

      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-10 sm:px-8 lg:pt-28">
        <div className="grid gap-14 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.3fr_2fr] lg:gap-14">
          <div>
            <Logo size="footer" />
            {text && <p className="mt-6 max-w-sm leading-relaxed text-white/60">{text}</p>}
            <ul className="mt-8 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B441]" />
                {contact.address}
              </li>
              <li>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-white">
                  <Phone className="h-4 w-4 text-[#F2B441]" />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-white">
                  <Mail className="h-4 w-4 text-[#F2B441]" />
                  {contact.email}
                </a>
              </li>
            </ul>
            <SocialIcons className="mt-8" links={social} />
          </div>

          <div className="grid grid-cols-2 gap-10">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#F2B441]">{group.title}</p>
                <ul className="space-y-3">
                  {group.links.map((link) => {
                    // A link is either a plain label (no page yet) or { label, href }.
                    const { label, href = "#" } = typeof link === "string" ? { label: link } : link;
                    return (
                      <li key={label}>
                        <Link
                          href={href}
                          className="group inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                        >
                          {label}
                          <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-center text-xs text-white/45 sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {year} {copyright}
          </p>
          {credit && <p>{credit}</p>}
        </div>
      </div>
    </footer>
  );
}
