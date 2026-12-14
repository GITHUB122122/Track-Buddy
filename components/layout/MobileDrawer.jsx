"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { navLinks, contact as defaultContact } from "@/data/site";
import { withMenus } from "@/lib/content/navigation";

export default function MobileDrawer({ open, onClose, onBuildTrip, contact = defaultContact, links }) {
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#0F2A24]/60 backdrop-blur-sm transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-[#0F2A24] text-[#F7F9F6] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-[#F2B441] hover:text-[#F2B441]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
          <ul className="divide-y divide-white/10">
            {(links ?? withMenus(navLinks)).map((item) =>
              item.columns ? (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    aria-expanded={expanded === item.label}
                    className="flex w-full items-center justify-between py-4 font-display text-2xl"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-5 w-5 text-[#F2B441] transition-transform duration-300 ${
                        expanded === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-500 ${
                      expanded === item.label ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      {item.columns.map((col) => (
                        <div key={col.title} className="mb-4">
                          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2B441]">
                            {col.title}
                          </p>
                          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                            {col.links.map((link) => (
                              <li key={link.label}>
                                <Link href={link.href} onClick={onClose} className="text-sm text-white/75 hover:text-white">
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} onClick={onClose} className="block py-4 font-display text-2xl">
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="space-y-4 border-t border-white/10 px-6 py-6">
          <Button type="button" onClick={onBuildTrip} className="w-full" aria-haspopup="dialog">
            Build My Trip
          </Button>
          <div className="flex flex-col gap-2 text-sm text-white/70">
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 text-[#F2B441]" /> {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 text-[#F2B441]" /> {contact.email}
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
