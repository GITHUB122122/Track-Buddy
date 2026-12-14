import { forgotPassword } from "@/lib/auth/customerAccount";

// Emails a single-use reset link. Always answers the same way, whether or not the email is registered.
export const POST = forgotPassword;
