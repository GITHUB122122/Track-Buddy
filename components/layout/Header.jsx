"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/layout/Dropdown";
import MobileDrawer from "@/components/layout/MobileDrawer";
import TripPlanner from "@/components/trip-planner/TripPlanner";
import AuthModal from "@/components/auth/AuthModal";
import useCustomerSession from "@/components/auth/useCustomerSession";
import { tripPlanner } from "@/data/tripPlanner";
import { navLinks, contact as defaultContact } from "@/data/site";

export default function Header({ contact = defaultContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { user, signedIn } = useCustomerSession();

  // Build My Trip needs a signed in customer; everyone else is asked to sign in first.
  const buildTrip = () => (user ? setPlannerOpen(true) : setAuthOpen(true));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0F2A24]/90 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((item) =>
                item.columns ? (
                  <li key={item.label}>
                    <Dropdown item={item} />
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="relative rounded-full px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white after:absolute after:bottom-1 after:left-4 after:right-4 after:h-px after:origin-left after:scale-x-0 after:bg-[#F2B441] after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="hidden items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white xl:flex"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20">
                <Phone className="h-4 w-4" />
              </span>
              {contact.phone}
            </a>
            <div className="hidden sm:block">
              <Button type="button" size="sm" className="whitespace-nowrap" aria-haspopup="dialog" onClick={buildTrip}>
                Build My Trip
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-[#F2B441] hover:text-[#F2B441] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        contact={contact}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onBuildTrip={() => {
          setDrawerOpen(false);
          buildTrip();
        }}
      />
      {/* Rendered outside <header>: its backdrop blur would otherwise trap a fixed overlay. */}
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={(customer) => {
          signedIn(customer);
          setAuthOpen(false);
          setPlannerOpen(true);
        }}
      />
      <TripPlanner open={plannerOpen} onClose={() => setPlannerOpen(false)} config={tripPlanner} />
    </>
  );
}
