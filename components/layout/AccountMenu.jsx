"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LogOut, UserRound } from "lucide-react";

/**
 * Header account icon. Signed out: opens the login modal (`onLogin`). Signed in: a small menu with
 * My Account (/account) and Logout. `user` and `onLogout` come from useCustomerSession in Header.jsx.
 */
export default function AccountMenu({ user, onLogin, onLogout }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const logout = async () => {
    setBusy(true);
    await onLogout();
    setBusy(false);
    setOpen(false);
  };

  const item =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#0F2A24] transition-colors hover:bg-[#0F2A24]/6 focus-visible:outline-2 focus-visible:outline-[#2F7A55]";

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => (user ? setOpen((v) => !v) : onLogin())}
        aria-label={user ? "Account menu" : "Log in"}
        aria-haspopup={user ? "menu" : "dialog"}
        aria-expanded={user ? open : undefined}
        className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 text-white transition-colors hover:border-[#F2B441] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-[#F2B441]"
      >
        <UserRound aria-hidden="true" className="h-5 w-5" />
      </button>

      {user && open && (
        <div role="menu" className="absolute top-full right-0 z-10 mt-2 w-52 rounded-xl border border-[#0F2A24]/10 bg-white p-1.5 shadow-[0_20px_40px_-15px_rgba(15,42,36,0.45)]">
          {user.name && <p className="truncate px-3 pt-2 pb-1 text-xs text-[#0F2A24]/55">{user.name}</p>}
          <Link href="/account" role="menuitem" onClick={() => setOpen(false)} className={item}>
            <UserRound aria-hidden="true" className="h-4 w-4 text-[#2F7A55]" />
            My Account
          </Link>
          <button type="button" role="menuitem" onClick={logout} disabled={busy} className={`${item} disabled:opacity-60`}>
            <LogOut aria-hidden="true" className="h-4 w-4 text-[#2F7A55]" />
            {busy ? "Logging out" : "Logout"}
          </button>
        </div>
      )}
    </div>
  );
}
