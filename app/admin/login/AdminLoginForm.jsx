"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Loader2, LockKeyhole } from "lucide-react";

const inputClass =
  "h-11 w-full rounded-lg border border-[#0F2A24]/15 bg-white px-3.5 text-sm text-[#0F2A24] outline-none transition-colors placeholder:text-[#0F2A24]/35 focus:border-[#2F7A55] focus:ring-2 focus:ring-[#2F7A55]/20 aria-[invalid=true]:border-red-500";

/** Branded admin sign in. Talks only to /api/auth/admin/login; the session lives in an httpOnly cookie. */
export default function AdminLoginForm({ next, notice }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const submit = async (event) => {
    event.preventDefault();
    const errors = {};
    if (!email.trim()) errors.email = "Enter your email address.";
    if (!password) errors.password = "Enter your password.";
    setFieldErrors(errors);
    setError("");
    if (Object.keys(errors).length) return;

    setBusy(true);
    try {
      const response = await fetch("/api/auth/admin/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setError(data.message ?? "Sign in failed. Please try again.");
        setPassword("");
        setBusy(false);
        return;
      }
      window.location.assign(next);
    } catch {
      setError("We could not reach the server. Please check your connection and try again.");
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-dvh bg-[#F4F6F3] text-[#0F2A24]">
      <aside className="relative hidden w-[44%] max-w-xl flex-col justify-between overflow-hidden bg-[#0F2A24] p-10 text-white lg:flex">
        <svg aria-hidden="true" viewBox="0 0 600 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-64 w-full">
          <path d="M0 260 L120 120 L190 190 L300 60 L400 170 L470 110 L600 230 L600 260 Z" fill="#163A31" />
          <path d="M0 260 L90 190 L170 230 L280 150 L380 220 L500 170 L600 240 L600 260 Z" fill="#1D4A3E" />
        </svg>
        <Brand />
        <div className="relative max-w-sm">
          <h1 className="font-display text-3xl leading-tight font-bold">
            Manage every <em className="font-normal text-[#F2B441]">journey</em>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/65">Treks, destinations, stories and enquiries for the Tripophile website, in one place.</p>
        </div>
        <p className="relative text-xs text-white/40">Authorised team members only.</p>
      </aside>

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-sm animate-[admin-rise_0.25s_ease-out]">
          <div className="mb-8 lg:hidden">
            <Brand dark />
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0F2A24] text-[#F2B441]">
            <LockKeyhole aria-hidden="true" className="h-5 w-5" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold">
            Admin <em className="font-normal text-[#2F7A55]">sign in</em>
          </h2>
          <p className="mt-1.5 text-sm text-[#0F2A24]/60">Sign in with your administrator account to continue.</p>

          {(error || notice) && (
            <p role={error ? "alert" : "status"} className={`mt-5 rounded-lg px-3.5 py-2.5 text-sm ${error ? "bg-red-50 text-red-700" : "bg-[#2F7A55]/10 text-[#2F7A55]"}`}>
              {error || notice}
            </p>
          )}

          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium">
                Email address
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "admin-email-error" : undefined}
                className={inputClass}
                autoFocus
              />
              {fieldErrors.email && (
                <p id="admin-email-error" className="mt-1 text-xs text-red-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.password)}
                  aria-describedby={fieldErrors.password ? "admin-password-error" : undefined}
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Hide password" : "Show password"}
                  aria-pressed={show}
                  className="absolute inset-y-0 right-0 grid w-11 place-items-center text-[#0F2A24]/50 hover:text-[#0F2A24]"
                >
                  {show ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p id="admin-password-error" className="mt-1 text-xs text-red-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#F2B441] text-sm font-semibold text-[#0F2A24] transition-colors hover:bg-[#E5A52F] disabled:cursor-wait disabled:opacity-70"
            >
              {busy && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
              {busy ? "Signing in" : "Sign In"}
            </button>
          </form>

          <Link href="/" className="mt-8 inline-flex items-center gap-1.5 text-sm text-[#0F2A24]/55 hover:text-[#2F7A55]">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to website
          </Link>
        </div>
      </main>
    </div>
  );
}

function Brand({ dark = false }) {
  return (
    <span className="relative flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#F2B441]">
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M3 25 L13 9 L18 17 L21 13 L29 25 Z" fill="#0F2A24" />
          <path d="M13 9 L15.5 13 L13.8 12.4 L12 14 L10.9 12.4 Z" fill="#F7F9F6" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-semibold ${dark ? "text-[#0F2A24]" : "text-white"}`}>
          Trip<em className="font-normal italic text-[#F2B441]">ophile</em>
        </span>
        <span className={`block text-[10px] font-semibold tracking-[0.2em] uppercase ${dark ? "text-[#0F2A24]/45" : "text-white/45"}`}>Admin</span>
      </span>
    </span>
  );
}
