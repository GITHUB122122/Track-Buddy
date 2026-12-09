import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { adminPanelEnabled } from "@/lib/auth/config";
import { getSessionUser } from "@/lib/auth/session";
import { adminMetadata } from "@/app/admin/_components/adminGuard";
import AdminLoginForm from "./AdminLoginForm";
import "../admin.css";

export const metadata = adminMetadata({ title: "Sign In | Tripophile Admin", robots: { index: false, follow: false } });

const NOTICES = {
  expired: "Your session has ended. Please sign in again.",
  "signed-out": "You have been signed out.",
};

// Only same-site admin paths are accepted as a return target.
const safeNext = (value) => (typeof value === "string" && /^\/admin(\/|$|\?)/.test(value) && !value.startsWith("/admin/login") ? value : "/admin");

export default async function AdminLoginPage({ searchParams }) {
  await connection();
  if (!adminPanelEnabled) notFound();
  const params = await searchParams;
  const next = safeNext(params?.next);
  if (await getSessionUser("admin")) redirect(next);
  return <AdminLoginForm next={next} notice={NOTICES[params?.reason] ?? null} />;
}
