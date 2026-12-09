import { checkSameOrigin, fail } from "@/lib/auth/request";

// Password reset needs an email service, which is not configured yet.
export async function POST(request) {
  const blocked = checkSameOrigin(request);
  if (blocked) return blocked;
  return fail(501, "Password reset by email is not available yet. Please contact our support team for help with your account.", { code: "not_available" });
}
