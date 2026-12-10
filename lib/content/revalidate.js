import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";

/**
 * Expires cached public data after an admin change, so the next visit to any affected page is
 * rendered with fresh data (no stale content is served, no rebuild or redeploy needed).
 */
export function revalidateContent(tags = [], { layout = false } = {}) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  if (layout) revalidatePath("/", "layout");
}
