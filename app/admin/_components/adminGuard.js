import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { SESSION_KINDS, adminPanelEnabled } from "@/lib/auth/config";
import { getSessionUser } from "@/lib/auth/session";

// Server-side admin authorization. Called by the panel layout AND every admin page, because Next.js
// renders a page in parallel with its layout, so a layout-only check would not protect page output.
// proxy.js redirects anonymous visitors early, but this check (signature, revocable server session,
// active account, admin role) is the one that is enforced.

export const adminEnabled = adminPanelEnabled;

// One database check per request, shared by the layout and the page.
const currentAdmin = cache(() => getSessionUser("admin"));

/** Returns the signed in admin, or redirects to /admin/login. 404 while the panel is disabled. */
export async function requireAdmin() {
  await connection(); // always render per request, never prerender admin output
  if (!adminPanelEnabled) notFound();
  const session = await currentAdmin();
  if (session) return session.user;
  const hadCookie = (await cookies()).has(SESSION_KINDS.admin.cookie);
  redirect(hadCookie ? "/admin/login?reason=expired" : "/admin/login");
}

/** Page metadata that is only emitted while the admin is enabled, so production 404s reveal nothing. */
export const adminMetadata = (metadata) => (adminEnabled ? metadata : {});
