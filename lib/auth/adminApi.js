import "server-only";
import { checkSameOrigin, fail, serverError } from "@/lib/auth/request";
import { getSessionUser } from "@/lib/auth/session";
import { connectToDatabase } from "@/lib/mongodb";

/**
 * Wraps an admin Route Handler. Every call is checked on the server: a valid, unrevoked admin
 * session (admin role, active account, 2 hour JWT) is required, and state-changing requests must
 * come from this site (CSRF). The handler receives { params, admin }.
 */
export function adminRoute(handler, { multipart = false } = {}) {
  return async function route(request, context) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      const blocked = checkSameOrigin(request, { multipart });
      if (blocked) return blocked;
    }
    try {
      const session = await getSessionUser("admin");
      if (!session) return fail(401, "Your admin session has ended. Please sign in again.", { code: "unauthorized" });
      await connectToDatabase();
      return await handler(request, { params: await context?.params, admin: session.user });
    } catch (error) {
      return serverError(error, "admin-api");
    }
  };
}
