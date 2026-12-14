import { adminRoute } from "@/lib/auth/adminApi";
import { listCustomers } from "@/lib/auth/adminCustomers";

export const dynamic = "force-dynamic";

export const GET = adminRoute(() => listCustomers());
