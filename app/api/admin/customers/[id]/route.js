import { adminRoute } from "@/lib/auth/adminApi";
import { getCustomer, updateCustomer } from "@/lib/auth/adminCustomers";

export const dynamic = "force-dynamic";

export const GET = adminRoute((request, { params }) => getCustomer(params.id));
export const PATCH = adminRoute((request, { params }) => updateCustomer(params.id, request));
