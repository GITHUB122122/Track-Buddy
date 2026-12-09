"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Info, LoaderCircle, X } from "lucide-react";
import Button from "@/components/ui/Button";
import SafeImage from "@/components/destinations/SafeImage";
import AuthField from "@/components/auth/AuthField";
import { images } from "@/data/site";
import { CUSTOMER_AUTH_ENABLED, registerCustomer, requestPasswordReset, signInCustomer } from "@/utils/customerAuth";
import motion from "@/components/trip-planner/tripPlanner.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const views = {
  login: {
    title: "Welcome",
    accent: "back.",
    intro: "Sign in to plan your trip with Tripophile.",
    submit: "Sign In & Continue",
    busy: "Signing in",
  },
  register: {
    title: "Create your",
    accent: "account.",
    intro: "Join Tripophile to plan and keep track of your trips.",
    submit: "Create Account",
    busy: "Creating account",
  },
  forgot: {
    title: "Reset your",
    accent: "password.",
    intro: "Enter your email and we will send you a link to choose a new password.",
    submit: "Send Reset Link",
    busy: "Sending link",
  },
};

const empty = { name: "", email: "", password: "", confirm: "" };

function validate(view, v) {
  const errors = {};
  if (view === "register" && v.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!v.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(v.email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  if (view === "login" && !v.password) errors.password = "Enter your password.";
  if (view === "register") {
    if (v.password.length < 8 || !/[A-Za-z]/.test(v.password) || !/\d/.test(v.password)) errors.password = "Use at least 8 characters, including a letter and a number.";
    if (!v.confirm) errors.confirm = "Confirm your password.";
    else if (v.confirm !== v.password) errors.confirm = "Passwords do not match.";
  }
  return errors;
}

/**
 * Customer sign in, registration and password reset in one modal.
 * Calls the real auth client (utils/customerAuth.js); while the backend is not connected every
 * submission ends with a clear "not available yet" message and nobody is signed in.
 * onAuthenticated(user) runs only after a genuine successful response from the server.
 */
export default function AuthModal({ open, onClose, onAuthenticated, initialView = "login" }) {
  const uid = useId();
  const dialogRef = useRef(null);
  const headingRef = useRef(null);
  const firstFieldRef = useRef(null);
  const [view, setView] = useState(initialView);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const firstRender = useRef(true);

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Reset when opened; scroll lock, Escape, focus capture and restore.
  useEffect(() => {
    if (!open) return;
    setView(initialView);
    setValues(empty);
    setErrors({});
    setFormError("");
    setNotice("");
    firstRender.current = true;
    const returnFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      if (returnFocus?.isConnected) returnFocus.focus();
    };
  }, [open, initialView]);

  // First field on open; the heading when switching views, so screen readers announce the change.
  useEffect(() => {
    if (!open) return;
    if (firstRender.current) {
      firstRender.current = false;
      firstFieldRef.current?.focus();
    } else headingRef.current?.focus();
  }, [open, view]);

  if (!open) return null;

  const copy = views[view];
  const id = (name) => `${uid}-${name}`;

  const set = (name) => (value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
    setFormError("");
  };

  const switchView = (next) => {
    setView(next);
    setErrors({});
    setFormError("");
    setNotice("");
    setValues((v) => ({ ...empty, email: v.email }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const found = validate(view, values);
    setErrors(found);
    setFormError("");
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(id(first))?.focus();

    setLoading(true);
    try {
      const email = values.email.trim();
      if (view === "forgot") {
        await requestPasswordReset({ email });
        setNotice("If an account exists for this email, a reset link is on its way.");
      } else {
        const user =
          view === "login"
            ? await signInCustomer({ email, password: values.password })
            : await registerCustomer({ name: values.name.trim(), email, password: values.password });
        if (user) onAuthenticated(user);
      }
    } catch (err) {
      setErrors(err.fieldErrors ?? {});
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const trapFocus = (e) => {
    if (e.key !== "Tab") return;
    const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === headingRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const linkButton = "font-semibold text-[#2F7A55] underline-offset-4 transition-colors hover:text-[#0F2A24] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div aria-hidden="true" onClick={onClose} className={`absolute inset-0 bg-[#0B1412]/70 backdrop-blur-sm ${motion.overlay}`} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id("heading")}
        aria-describedby={id("intro")}
        onKeyDown={trapFocus}
        className={`relative grid max-h-[94dvh] w-full max-w-4xl overflow-hidden rounded-t-[28px] bg-[#F7F9F6] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:rounded-[28px] md:grid-cols-[0.9fr_1.1fr] ${motion.dialog}`}
      >
        {/* Mountain panel (hidden on small screens) */}
        <div className="relative hidden overflow-hidden bg-[#0F2A24] md:block">
          <SafeImage src={images.snowRidge} alt="" fill sizes="400px" className="object-cover opacity-70" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0B1412]/95 via-[#0B1412]/40 to-[#0B1412]/10" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F2B441] uppercase">Build My Trip</p>
            <p className="mt-3 font-display text-3xl leading-tight font-bold">
              Your next adventure <em className="font-normal italic text-[#F2B441]">starts here.</em>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/75">Sign in to tell us about the trip you have in mind.</p>
          </div>
        </div>

        {/* Form panel */}
        <div className="flex max-h-[94dvh] flex-col overflow-y-auto">
          <div className="flex items-start justify-between gap-4 px-6 pt-6 sm:px-8 sm:pt-8">
            <div key={view} className={motion.step}>
              <h2
                ref={headingRef}
                id={id("heading")}
                tabIndex={-1}
                className="font-display text-2xl leading-tight font-bold tracking-tight text-[#0F2A24] outline-none sm:text-[1.75rem]"
              >
                {copy.title} <em className="font-normal italic text-[#2F7A55]">{copy.accent}</em>
              </h2>
              <p id={id("intro")} className="mt-1 text-sm text-[#0F2A24]/60">
                {copy.intro}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sign in"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0F2A24]/15 text-[#0F2A24] transition-colors hover:border-[#0F2A24] hover:bg-[#0F2A24] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          {!CUSTOMER_AUTH_ENABLED && (
            <p className="mx-6 mt-5 flex gap-2.5 rounded-xl border border-[#F2B441]/50 bg-[#F2B441]/12 px-4 py-3 text-[13px] leading-relaxed text-[#0F2A24]/80 sm:mx-8">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#B07A12]" />
              <span>
                Customer sign in is coming soon and is not available yet. To plan a trip now,{" "}
                <Link href="/contact" onClick={onClose} className={linkButton}>
                  contact our team
                </Link>
                .
              </span>
            </p>
          )}

          <form key={view} noValidate onSubmit={submit} aria-busy={loading} className={`space-y-4 px-6 pt-5 pb-6 sm:px-8 sm:pb-8 ${motion.step}`}>
            {view === "register" && (
              <AuthField id={id("name")} label="Full name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" inputRef={firstFieldRef} disabled={loading} />
            )}
            <AuthField
              id={id("email")}
              label="Email address"
              type="email"
              value={values.email}
              onChange={set("email")}
              error={errors.email}
              autoComplete="email"
              inputRef={view === "register" ? undefined : firstFieldRef}
              disabled={loading}
            />
            {view !== "forgot" && (
              <AuthField
                id={id("password")}
                label="Password"
                type="password"
                value={values.password}
                onChange={set("password")}
                error={errors.password}
                autoComplete={view === "login" ? "current-password" : "new-password"}
                hint={view === "register" ? "At least 8 characters, including a letter and a number." : undefined}
                disabled={loading}
              />
            )}
            {view === "register" && (
              <AuthField
                id={id("confirm")}
                label="Confirm password"
                type="password"
                value={values.confirm}
                onChange={set("confirm")}
                error={errors.confirm}
                autoComplete="new-password"
                disabled={loading}
              />
            )}

            {view === "login" && (
              <div className="flex justify-end">
                <button type="button" onClick={() => switchView("forgot")} className={`text-sm ${linkButton}`}>
                  Forgot password?
                </button>
              </div>
            )}

            <div aria-live="polite">
              {formError && (
                <p role="alert" className="rounded-xl border border-[#B42318]/25 bg-[#B42318]/5 px-4 py-3 text-sm text-[#B42318]">
                  {formError}
                </p>
              )}
              {notice && <p className="rounded-xl border border-[#2F7A55]/25 bg-[#2F7A55]/8 px-4 py-3 text-sm text-[#2F7A55]">{notice}</p>}
            </div>

            <Button type="submit" size="md" className="w-full disabled:cursor-wait disabled:opacity-80" disabled={loading}>
              {loading ? (
                <>
                  <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                  {copy.busy}
                  <span className="sr-only">, please wait</span>
                </>
              ) : (
                <>
                  {copy.submit}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </>
              )}
            </Button>

            <p className="text-center text-sm text-[#0F2A24]/65">
              {view === "login" ? (
                <>
                  New to Tripophile?{" "}
                  <button type="button" onClick={() => switchView("register")} className={linkButton}>
                    Create Account
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => switchView("login")} className={`inline-flex items-center gap-1.5 ${linkButton}`}>
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Return to Sign In
                </button>
              )}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
