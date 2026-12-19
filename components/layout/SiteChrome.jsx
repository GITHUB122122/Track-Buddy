"use client";

import { usePathname } from "next/navigation";

/**
 * Wraps public pages with the global header, <main> and footer.
 * Admin routes (/admin, including its sign in) render on their own, without the public chrome.
 * `beforeFooter` (recognitions and affiliations) sits above the footer, except on account pages
 * (sign in, password reset, email verification).
 */
const within = (pathname, base) => pathname === base || pathname?.startsWith(`${base}/`);

export default function SiteChrome({ header, footer, beforeFooter = null, children }) {
  const pathname = usePathname();
  if (within(pathname, "/admin")) return children;

  return (
    <>
      {header}
      <main>{children}</main>
      {!within(pathname, "/account") && beforeFooter}
      {footer}
    </>
  );
}
