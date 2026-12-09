import { registerCustomer } from "@/lib/auth/handlers";

// Public registration. Always creates a "user" account; admins are created with scripts/create-admin.mjs.
export const POST = registerCustomer;
