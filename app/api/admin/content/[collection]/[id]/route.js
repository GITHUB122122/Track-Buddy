import { adminRoute } from "@/lib/auth/adminApi";
import { deleteItem, getItem, updateItem } from "@/lib/content/adminHandlers";

export const dynamic = "force-dynamic";

export const GET = adminRoute((request, { params }) => getItem(params.collection, params.id));
export const PATCH = adminRoute((request, { params, admin }) => updateItem(params.collection, params.id, request, admin));
export const DELETE = adminRoute((request, { params }) => deleteItem(params.collection, params.id));
