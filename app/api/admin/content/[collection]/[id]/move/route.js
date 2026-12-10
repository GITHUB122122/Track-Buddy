import { adminRoute } from "@/lib/auth/adminApi";
import { moveItem } from "@/lib/content/adminHandlers";

export const POST = adminRoute((request, { params }) => moveItem(params.collection, params.id, request));
