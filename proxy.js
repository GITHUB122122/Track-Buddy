import { NextResponse } from "next/server";
import { SESSION_KINDS, adminPanelEnabled, cookieOptions } from "@/lib/auth/config";
import { verifySessionToken } from "@/lib/auth/jwt";

// First line of defence for /admin: visitors without a valid admin token (signature, issuer,
// admin audience and role, 2 hour expiry) are sent to /admin/login before any admin page renders.
// The authoritative check, including server side revocation, runs again in every admin page and
// layout (app/admin/_components/adminGuard.js) and in the auth Route Handlers.

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  // While the panel is disabled, let the pages answer with a plain 404.
  if (!adminPanelEnabled || pathname === "/admin/login") return NextResponse.next();

  const cookie = request.cookies.get(SESSION_KINDS.admin.cookie)?.value;
  if (await verifySessionToken(cookie, "admin")) return NextResponse.next();

  const login = new URL("/admin/login", request.url);
  login.searchParams.set("next", pathname + search);
  if (cookie) login.searchParams.set("reason", "expired");
  const response = NextResponse.redirect(login);
  if (cookie) response.cookies.set(SESSION_KINDS.admin.cookie, "", cookieOptions("admin", 0));
  return response;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
