// Authentication settings shared by Route Handlers, server pages and proxy.js. No secrets here.
// Admin and customer sessions are fully separate: different cookies, audiences and lifetimes, so a
// customer token can never be accepted where an admin token is required.

const secure = process.env.NODE_ENV === "production";
// "__Host-" cookies must be Secure, host-only and path "/", which blocks subdomain overrides.
const prefix = secure ? "__Host-" : "";

export const ISSUER = "tripophile";

export const SESSION_KINDS = {
  admin: {
    cookie: `${prefix}tp_admin_session`,
    audience: "tripophile:admin",
    role: "admin",
    ttlSeconds: 2 * 60 * 60, // exactly two hours
    sameSite: "strict",
  },
  customer: {
    cookie: `${prefix}tp_session`,
    audience: "tripophile:customer",
    role: "user",
    ttlSeconds: 7 * 24 * 60 * 60,
    sameSite: "lax",
  },
};

export const cookieOptions = (kind, maxAge) => ({
  httpOnly: true,
  secure,
  sameSite: SESSION_KINDS[kind].sameSite,
  path: "/",
  maxAge,
});

// Admin panel availability. Development: always on. Production: off unless explicitly enabled
// with ADMIN_PANEL_ENABLED=true once the admin content is backed by real APIs.
export const adminPanelEnabled = process.env.NODE_ENV !== "production" || process.env.ADMIN_PANEL_ENABLED === "true";
