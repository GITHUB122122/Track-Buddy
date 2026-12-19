// Finer grained admin permissions, prepared for later. Sign in is enforced today by lib/auth (admin
// role, 2 hour JWT in an httpOnly cookie, revocable server session; see adminGuard.js and proxy.js).
// Once content CRUD APIs exist, the server can check these rules per action as well.

export const ROLES = {
  owner: "Owner",
  editor: "Content editor",
  support: "Enquiry support",
};

// Collection keys match AdminStore collections; "*" means every collection.
export const PERMISSIONS = {
  owner: { read: ["*"], write: ["*"], delete: ["*"], settings: true },
  editor: {
    read: ["*"],
    write: ["treks", "trekRegions", "destinations", "packages", "blogs", "reviews", "team", "media"],
    delete: ["blogs", "media"],
    settings: false,
  },
  support: { read: ["enquiries", "reviews"], write: ["enquiries"], delete: [], settings: false },
};

/** Whether a role may perform an action ("read" | "write" | "delete") on a collection. */
export function can(role, action, collection) {
  const rules = PERMISSIONS[role]?.[action];
  return Array.isArray(rules) && (rules.includes("*") || rules.includes(collection));
}
