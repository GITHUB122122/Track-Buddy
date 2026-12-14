import { getAccount } from "@/lib/auth/customerAccount";

// The signed in customer's own profile, enquiry history and reviews.
export const dynamic = "force-dynamic";
export const GET = getAccount;
