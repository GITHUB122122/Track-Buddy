"use client";

import { usePathname } from "next/navigation";

/**
 * Wraps public pages with the global header, <main> and footer.
 * Admin routes (/admin) render on their own, without the public chrome.
 */
export default function SiteChrome({ header, footer, children }) {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname?.startsWith("/admin/")) return children;

  return (
    <>
      {header}
      <main>{children}</main>
      {footer}
    </>
  );
}
