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
import AccountMenu from "@/components/layout/AccountMenu";
import { signOutCustomer } from "@/utils/customerAuth";
import { tripPlanner } from "@/data/tripPlanner";
import { navLinks as defaultNavLinks, contact as defaultContact } from "@/data/site";
import { withMenus } from "@/lib/content/navigation";

export default function Header({ contact = defaultContact, trekNav = null, destinationNav = null, navLinks = defaultNavLinks }) {
  // Links from the admin Header & Footer page (defaults: data/site.js); Treks and Destinations menus
  // from MongoDB (app/layout.jsx).
  const links = withMenus(navLinks, { treks: trekNav, destinations: destinationNav });
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { user, signedIn } = useCustomerSession();
  // What to do once the login modal succeeds: open the planner only if Build My Trip asked for it.
  const [openPlannerAfterAuth, setOpenPlannerAfterAuth] = useState(false);

  // Build My Trip needs a signed in customer; everyone else is asked to sign in first.
  const buildTrip = () => {
    if (user) return setPlannerOpen(true);
    setOpenPlannerAfterAuth(true);
    setAuthOpen(true);
  };
  const logIn = () => {
    setOpenPlannerAfterAuth(false);
    setAuthOpen(true);
  };
  const logOut = async () => {
    await signOutCustomer().catch(() => {});
    signedIn(null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled ? "bg-[#0F2A24]/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[height] duration-500 sm:px-8 ${
            scrolled ? "h-18" : "h-21"
          }`}
        >
          <Logo compact />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-3 xl:gap-4">
              {links.map((item) =>
                item.columns ? (
                  <li key={item.label}>
                    <Dropdown item={item} />
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="relative block whitespace-nowrap rounded-[6px] px-3 py-2 text-[14.5px] font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B441] after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-[#F2B441] after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3 xl:gap-7">
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="hidden items-center gap-2 whitespace-nowrap text-[14.5px] font-medium text-white/90 transition-colors hover:text-white xl:flex"
            >
              <Phone className="h-4 w-4 text-[#F2B441]" aria-hidden="true" />
              {contact.phone}
            </a>
            <div className="hidden sm:block">
              <Button type="button" size="nav" shape="square" className="whitespace-nowrap" aria-haspopup="dialog" onClick={buildTrip}>
                Build My Trip
              </Button>
            </div>
            <AccountMenu user={user} onLogin={logIn} onLogout={logOut} />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 text-white transition-colors hover:border-[#F2B441] hover:text-[#F2B441] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        {/* Hairline under the transparent header; hidden once the solid bar appears. */}
        <div aria-hidden="true" className={`mx-auto max-w-7xl px-5 transition-opacity duration-500 sm:px-8 ${scrolled ? "opacity-0" : "opacity-100"}`}>
          <div className="h-px bg-white/15" />
        </div>
      </header>

      <MobileDrawer
        contact={contact}
        links={links}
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
          if (openPlannerAfterAuth) setPlannerOpen(true);
          setOpenPlannerAfterAuth(false);
        }}
      />
      <TripPlanner open={plannerOpen} onClose={() => setPlannerOpen(false)} config={tripPlanner} />
    </>
  );
}
