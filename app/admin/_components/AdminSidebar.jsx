"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import AdminIcon from "@/app/admin/_components/AdminIcon";
import { adminNav } from "@/app/admin/_data/navigation";

function BrandMark({ collapsed }) {
  return (
    <Link href="/admin" className="flex items-center gap-2.5" aria-label="Tripophile admin dashboard">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#F2B441]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M3 25 L13 9 L18 17 L21 13 L29 25 Z" fill="#0F2A24" />
          <path d="M13 9 L15.5 13 L13.8 12.4 L12 14 L10.9 12.4 Z" fill="#F7F9F6" />
        </svg>
      </span>
      {!collapsed && (
        <span className="leading-tight">
          <span className="block font-display text-lg font-semibold text-white">
            Trip<em className="font-normal italic text-[#F2B441]">ophile</em>
          </span>
          <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">Admin</span>
        </span>
      )}
    </Link>
  );
}

function NavList({ collapsed, onNavigate }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {adminNav.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              aria-current={active ? "page" : undefined}
              className={`relative flex h-10 items-center gap-3 rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B441] ${
                collapsed ? "justify-center px-0" : "px-3"
              } ${active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`}
            >
              {active && <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-[#F2B441]" />}
              <AdminIcon name={item.icon} className={`h-[18px] w-[18px] shrink-0 ${active ? "text-[#F2B441]" : ""}`} strokeWidth={1.9} />
              {collapsed ? <span className="sr-only">{item.label}</span> : item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Desktop sidebar (collapsible) plus the mobile navigation drawer. */
export default function AdminSidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  return (
    <>
      {/* Desktop */}
      <aside
        className={`sticky top-0 hidden h-dvh shrink-0 flex-col bg-[#0F2A24] transition-[width] duration-300 ease-out motion-reduce:transition-none lg:flex ${
          collapsed ? "w-[76px]" : "w-64"
        }`}
      >
        <div className={`flex h-16 items-center border-b border-white/8 ${collapsed ? "justify-center px-2" : "px-5"}`}>
          <BrandMark collapsed={collapsed} />
        </div>
        <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 py-4">
          <NavList collapsed={collapsed} />
        </nav>
        <div className="border-t border-white/8 p-3">
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className={`flex h-10 w-full items-center gap-3 rounded-lg text-sm font-medium text-white/60 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B441] ${
              collapsed ? "justify-center" : "px-3"
            }`}
          >
            {collapsed ? <PanelLeftOpen aria-hidden="true" className="h-[18px] w-[18px]" /> : <PanelLeftClose aria-hidden="true" className="h-[18px] w-[18px]" />}
            {!collapsed && "Collapse"}
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div onClick={onMobileClose} className={`absolute inset-0 bg-[#0B1412]/60 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`} />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation"
          inert={!mobileOpen}
          className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-[#0F2A24] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-white/8 px-5">
            <BrandMark />
            <button
              type="button"
              onClick={onMobileClose}
              aria-label="Close navigation"
              className="grid h-9 w-9 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Admin mobile" className="flex-1 overflow-y-auto px-3 py-4">
            <NavList onNavigate={onMobileClose} />
          </nav>
        </aside>
      </div>
    </>
  );
}
