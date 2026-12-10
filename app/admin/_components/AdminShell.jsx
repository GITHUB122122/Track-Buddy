"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/app/admin/_components/AdminSidebar";
import AdminHeader from "@/app/admin/_components/AdminHeader";
import { AdminStoreProvider } from "@/app/admin/_lib/AdminStore";

const STORAGE_KEY = "tripophile-admin-sidebar";

/** Admin layout frame: shared admin store, sidebar, sticky header, content area and footer. */
export default function AdminShell({ admin, initialData, children, footer }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem(STORAGE_KEY) === "collapsed");
  }, []);

  // Close the mobile drawer after navigating.
  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // The preview frame (/admin/preview) renders the public page on its own, without admin chrome.
  if (pathname?.startsWith("/admin/preview")) return <AdminStoreProvider initialData={initialData}>{children}</AdminStoreProvider>;

  const toggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem(STORAGE_KEY, next ? "collapsed" : "expanded");
  };

  return (
    <AdminStoreProvider initialData={initialData}>
      <div className="flex min-h-dvh bg-[#F4F6F3] text-[#0F2A24]">
        <AdminSidebar collapsed={collapsed} onToggle={toggle} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminHeader admin={admin} onMenu={() => setMobileOpen(true)} />
          <main id="admin-main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </main>
          {footer}
        </div>
      </div>
    </AdminStoreProvider>
  );
}
