"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, ExternalLink, LogOut, Menu } from "lucide-react";
import { findNavItem, findSubPage } from "@/app/admin/_data/navigation";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";

const initialsOf = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "A";

/** Top bar: page title with breadcrumbs, notifications, View Website and the admin profile. */
export default function AdminHeader({ admin, onMenu }) {
  const pathname = usePathname();
  const current = findNavItem(pathname);
  const section = current?.label ?? "Dashboard";
  const subPage = findSubPage(pathname);
  const title = subPage ?? section;
  const [open, setOpen] = useState(false);
  const { data } = useAdminStore();
  const newEnquiries = data.enquiries.filter((e) => e.status === "New").length;
  const pendingReviews = data.reviews.filter((r) => r.status === "Pending").length;
  const notifications = [
    newEnquiries > 0 && { id: "enquiries", text: `${newEnquiries} new ${newEnquiries === 1 ? "enquiry" : "enquiries"} to answer`, href: "/admin/enquiries" },
    pendingReviews > 0 && { id: "reviews", text: `${pendingReviews} ${pendingReviews === 1 ? "review is" : "reviews are"} waiting for approval`, href: "/admin/reviews" },
  ].filter(Boolean);
  const panelRef = useRef(null);
  const [signingOut, setSigningOut] = useState(false);

  // Revokes the session on the server; the login page is shown even if the request fails.
  const signOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/auth/admin/logout", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: "{}" });
    } catch {}
    window.location.assign("/admin/login?reason=signed-out");
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !panelRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-[#0F2A24]/8 bg-white/90 px-4 backdrop-blur-md sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open navigation"
        className="grid h-9 w-9 place-items-center rounded-lg text-[#0F2A24] hover:bg-[#0F2A24]/5 lg:hidden"
      >
        <Menu aria-hidden="true" className="h-5 w-5" />
      </button>

      <div className="min-w-0 flex-1">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs text-[#0F2A24]/50">
            <li>
              <Link href="/admin" className="hover:text-[#2F7A55]">
                Admin
              </Link>
            </li>
            {section !== "Dashboard" && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-3 w-3" />
                </li>
                {subPage ? (
                  <>
                    <li>
                      <Link href={current.href} className="hover:text-[#2F7A55]">
                        {section}
                      </Link>
                    </li>
                    <li aria-hidden="true">
                      <ChevronRight className="h-3 w-3" />
                    </li>
                    <li aria-current="page" className="truncate font-medium text-[#0F2A24]/70">
                      {subPage}
                    </li>
                  </>
                ) : (
                  <li aria-current="page" className="font-medium text-[#0F2A24]/70">
                    {section}
                  </li>
                )}
              </>
            )}
          </ol>
        </nav>
        <p className="truncate font-display text-base leading-tight font-semibold text-[#0F2A24]">{title}</p>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <Link
          href="/"
          target="_blank"
          rel="noopener"
          className="hidden h-9 items-center gap-2 rounded-lg border border-[#0F2A24]/15 px-3 text-sm font-semibold text-[#0F2A24] transition-colors hover:border-[#0F2A24]/30 hover:bg-[#F7F9F6] sm:inline-flex"
        >
          View Website
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>

        <div ref={panelRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={`Notifications, ${notifications.length} unread`}
            aria-expanded={open}
            aria-haspopup="true"
            className="relative grid h-9 w-9 place-items-center rounded-lg text-[#0F2A24]/70 transition-colors hover:bg-[#0F2A24]/5 hover:text-[#0F2A24]"
          >
            <Bell aria-hidden="true" className="h-[18px] w-[18px]" />
            {notifications.length > 0 && <span aria-hidden="true" className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F2B441] ring-2 ring-white" />}
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-72 animate-[admin-rise_0.18s_ease-out] overflow-hidden rounded-xl border border-[#0F2A24]/10 bg-white shadow-[0_24px_50px_-20px_rgba(15,42,36,0.45)]">
              <p className="border-b border-[#0F2A24]/8 px-4 py-3 text-sm font-semibold text-[#0F2A24]">Notifications</p>
              {notifications.length === 0 ? (
                <p className="px-4 py-4 text-sm text-[#0F2A24]/55">You are all caught up.</p>
              ) : (
                <ul className="divide-y divide-[#0F2A24]/6">
                  {notifications.map((n) => (
                    <li key={n.id}>
                      <Link href={n.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-sm text-[#0F2A24]/75 transition-colors hover:bg-[#F7F9F6] hover:text-[#0F2A24]">
                        {n.text}
                        <span className="mt-0.5 block text-xs text-[#0F2A24]/40">From this session&apos;s admin data</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 border-l border-[#0F2A24]/10 pl-2.5 sm:pl-3">
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-[#0F2A24] text-xs font-bold text-[#F2B441]">
            {initialsOf(admin?.name)}
          </span>
          <span className="hidden max-w-40 leading-tight md:block">
            <span className="block truncate text-sm font-semibold text-[#0F2A24]">{admin?.name}</span>
            <span className="block text-xs text-[#0F2A24]/50">Administrator</span>
          </span>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            aria-label="Log out"
            title="Log out"
            className="grid h-9 w-9 place-items-center rounded-lg text-[#0F2A24]/60 transition-colors hover:bg-[#0F2A24]/5 hover:text-[#0F2A24] disabled:opacity-50"
          >
            <LogOut aria-hidden="true" className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
