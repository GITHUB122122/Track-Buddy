import { adminRoute } from "@/lib/auth/adminApi";
import { createItem, listItems } from "@/lib/content/adminHandlers";

export const dynamic = "force-dynamic";

export const GET = adminRoute((request, { params }) => listItems(params.collection));
export const POST = adminRoute((request, { params, admin }) => createItem(params.collection, request, admin));
