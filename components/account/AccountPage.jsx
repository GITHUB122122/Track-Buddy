"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { BadgeCheck, LoaderCircle, LogOut, MailWarning, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import AuthField from "@/components/auth/AuthField";
import AuthModal from "@/components/auth/AuthModal";
import useCustomerSession from "@/components/auth/useCustomerSession";
import AccountBanner, { AccountCard, FormMessage } from "@/components/account/AccountBanner";
import { changePassword, getAccount, resendVerificationEmail, signOutCustomer, submitReview, updateProfile } from "@/utils/customerAuth";

const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const formatDate = (value) => (value ? dateFormat.format(new Date(value)) : "");
const inputClass =
  "block w-full rounded-xl border border-[#0F2A24]/15 bg-white px-4 text-[15px] text-[#0F2A24] outline-none transition-[border-color,box-shadow] focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15 disabled:opacity-60";
const chipTones = {
  green: "bg-[#2F7A55]/10 text-[#2F7A55]",
  gold: "bg-[#F2B441]/20 text-[#8A5D00]",
  muted: "bg-[#0F2A24]/6 text-[#0F2A24]/65",
};
const chipTone = { Published: "green", Converted: "green", Contacted: "green", "Awaiting approval": "gold", New: "gold", "Not published": "muted", Closed: "muted" };

function Chip({ children }) {
  return <span className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${chipTones[chipTone[children] ?? "muted"]}`}>{children}</span>;
}

function SubmitButton({ busy, busyLabel, children }) {
  return (
    <Button type="submit" size="md" disabled={busy} className="disabled:cursor-wait disabled:opacity-80">
      {busy ? (
        <>
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          {busyLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

/** Runs an async form action with busy state, field errors and one message line. */
function useFormAction() {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ tone: "success", text: "" });
  const run = async (action, success) => {
    if (busy) return;
    setBusy(true);
    setErrors({});
    setMessage({ tone: "success", text: "" });
    try {
      const result = await action();
      setMessage({ tone: "success", text: typeof success === "function" ? success(result) : success });
      return result;
    } catch (err) {
      setErrors(err.fieldErrors ?? {});
      setMessage({ tone: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };
  return { busy, errors, setErrors, message, run };
}

function ProfileSection({ profile, onSaved }) {
  const uid = useId();
  const [values, setValues] = useState({ name: profile.name, phone: profile.phone });
  const form = useFormAction();
  const resend = useFormAction();

  const submit = async (e) => {
    e.preventDefault();
    const saved = await form.run(() => updateProfile(values), "Your details are saved.");
    if (saved) onSaved(saved);
  };

  return (
    <AccountCard id={`${uid}-profile`} title="Your details" description="Keep your name and phone number up to date so our team can reach you.">
      <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <AuthField id={`${uid}-name`} label="Full name" value={values.name} onChange={(v) => setValues((s) => ({ ...s, name: v }))} error={form.errors.name} autoComplete="name" disabled={form.busy} />
        <AuthField id={`${uid}-phone`} label="Phone number (optional)" type="tel" value={values.phone} onChange={(v) => setValues((s) => ({ ...s, phone: v }))} error={form.errors.phone} autoComplete="tel" disabled={form.busy} />
        <div className="sm:col-span-2">
          <p className="mb-1.5 text-sm font-semibold text-[#0F2A24]">Email address</p>
          <p className="flex flex-wrap items-center gap-2 text-[15px] text-[#0F2A24]">
            {profile.email}
            {profile.emailVerified ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F7A55]">
                <BadgeCheck aria-hidden="true" className="h-4 w-4" /> Confirmed
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8A5D00]">
                <MailWarning aria-hidden="true" className="h-4 w-4" /> Not confirmed yet
              </span>
            )}
          </p>
          {!profile.emailVerified && (
            <div className="mt-3 rounded-xl border border-[#F2B441]/50 bg-[#F2B441]/10 px-4 py-3 text-sm text-[#0F2A24]/80">
              <p>Confirm your email to see your enquiry history and write reviews. We sent a link when you signed up; it may be in your spam folder.</p>
              <button
                type="button"
                disabled={resend.busy}
                onClick={() => resend.run(resendVerificationEmail, (r) => (r?.alreadyVerified ? "Your email is already confirmed. Reload the page to see it." : "A new confirmation link is on its way. It expires in 24 hours."))}
                className="mt-2 font-semibold text-[#2F7A55] underline-offset-4 hover:text-[#0F2A24] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] disabled:opacity-60"
              >
                {resend.busy ? "Sending" : "Send a new confirmation link"}
              </button>
              {resend.message.text && (
                <div className="mt-2">
                  <FormMessage tone={resend.message.tone}>{resend.message.text}</FormMessage>
                </div>
              )}
            </div>
          )}
        </div>
        <div aria-live="polite" className="sm:col-span-2">
          <FormMessage tone={form.message.tone}>{form.message.text}</FormMessage>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton busy={form.busy} busyLabel="Saving">
            Save details
          </SubmitButton>
        </div>
      </form>
    </AccountCard>
  );
}

function PasswordSection() {
  const uid = useId();
  const empty = { currentPassword: "", newPassword: "", confirm: "" };
  const [values, setValues] = useState(empty);
  const form = useFormAction();
  const set = (name) => (v) => setValues((s) => ({ ...s, [name]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (values.newPassword !== values.confirm) return form.setErrors({ confirm: "Passwords do not match." });
    const done = await form.run(
      () => changePassword({ currentPassword: values.currentPassword, newPassword: values.newPassword }),
      "Your password is changed. You stay signed in here and were signed out on your other devices."
    );
    if (done) setValues(empty);
  };

  return (
    <AccountCard id={`${uid}-password`} title="Change password" description="Use at least 8 characters, including a letter and a number.">
      <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]">
          <AuthField id={`${uid}-current`} label="Current password" type="password" value={values.currentPassword} onChange={set("currentPassword")} error={form.errors.currentPassword} autoComplete="current-password" disabled={form.busy} />
        </div>
        <AuthField id={`${uid}-new`} label="New password" type="password" value={values.newPassword} onChange={set("newPassword")} error={form.errors.newPassword} autoComplete="new-password" disabled={form.busy} />
        <AuthField id={`${uid}-confirm`} label="Confirm new password" type="password" value={values.confirm} onChange={set("confirm")} error={form.errors.confirm} autoComplete="new-password" disabled={form.busy} />
        <div aria-live="polite" className="sm:col-span-2">
          <FormMessage tone={form.message.tone}>{form.message.text}</FormMessage>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton busy={form.busy} busyLabel="Changing password">
            Change password
          </SubmitButton>
        </div>
      </form>
    </AccountCard>
  );
}

function EnquiriesSection({ enquiries, verified }) {
  const uid = useId();
  return (
    <AccountCard id={`${uid}-enquiries`} title="Your enquiries" description="Trip enquiries you sent us with this email address.">
      {!verified ? (
        <p className="text-sm text-[#0F2A24]/65">Confirm your email address to see your enquiries here.</p>
      ) : enquiries.length ? (
        <ul className="divide-y divide-[#0F2A24]/8 rounded-2xl border border-[#0F2A24]/8">
          {enquiries.map((e) => (
            <li key={e.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[#0F2A24]">
                  {e.type === "General" ? "Enquiry" : e.type}
                  {e.subject && <span className="font-normal text-[#0F2A24]/60">, {e.subject}</span>}
                </p>
                <Chip>{e.status}</Chip>
              </div>
              <p className="mt-0.5 text-xs text-[#0F2A24]/50">Sent {formatDate(e.receivedAt)}</p>
              {e.message && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#0F2A24]/70">{e.message}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[#0F2A24]/65">You have not sent us an enquiry yet.</p>
      )}
    </AccountCard>
  );
}

function ReviewsSection({ reviews, verified, onAdded }) {
  const uid = useId();
  const empty = { trip: "", rating: "", text: "" };
  const [values, setValues] = useState(empty);
  const form = useFormAction();
  const set = (name) => (e) => setValues((s) => ({ ...s, [name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const local = {};
    if (!values.rating) local.rating = "Choose a rating from 1 to 5.";
    if (values.text.trim().length < 20) local.text = "Please write at least 20 characters.";
    if (Object.keys(local).length) return form.setErrors(local);
    const review = await form.run(() => submitReview({ ...values, rating: Number(values.rating) }), "Thank you! Your review is with our team and will appear on the website once it is approved.");
    if (review) {
      onAdded(review);
      setValues(empty);
    }
  };

  const fieldError = (name) =>
    form.errors[name] && (
      <p id={`${uid}-${name}-error`} className="mt-1.5 text-xs font-medium text-[#B42318]">
        {form.errors[name]}
      </p>
    );

  return (
    <AccountCard id={`${uid}-reviews`} title="Your reviews" description="Share your experience. Our team reads every review before it is published.">
      {verified ? (
        <form noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-[1fr_180px]">
          <AuthField id={`${uid}-trip`} label="Trip or trek (optional)" value={values.trip} onChange={(v) => setValues((s) => ({ ...s, trip: v }))} disabled={form.busy} />
          <div>
            <label htmlFor={`${uid}-rating`} className="mb-1.5 block text-sm font-semibold text-[#0F2A24]">
              Rating
            </label>
            <select
              id={`${uid}-rating`}
              value={values.rating}
              onChange={set("rating")}
              disabled={form.busy}
              aria-invalid={form.errors.rating ? true : undefined}
              aria-describedby={form.errors.rating ? `${uid}-rating-error` : undefined}
              className={`${inputClass} h-12`}
            >
              <option value="">Choose</option>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "star" : "stars"}
                </option>
              ))}
            </select>
            {fieldError("rating")}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-text`} className="mb-1.5 block text-sm font-semibold text-[#0F2A24]">
              Your review
            </label>
            <textarea
              id={`${uid}-text`}
              rows={5}
              maxLength={2000}
              value={values.text}
              onChange={set("text")}
              disabled={form.busy}
              aria-invalid={form.errors.text ? true : undefined}
              aria-describedby={form.errors.text ? `${uid}-text-error` : undefined}
              className={`${inputClass} py-3 leading-relaxed`}
            />
            {fieldError("text")}
          </div>
          <div aria-live="polite" className="sm:col-span-2">
            <FormMessage tone={form.message.tone}>{form.message.text}</FormMessage>
          </div>
          <div className="sm:col-span-2">
            <SubmitButton busy={form.busy} busyLabel="Sending review">
              Submit review
            </SubmitButton>
          </div>
        </form>
      ) : (
        <p className="text-sm text-[#0F2A24]/65">Confirm your email address to write a review.</p>
      )}

      {reviews.length > 0 && (
        <ul className="mt-6 divide-y divide-[#0F2A24]/8 rounded-2xl border border-[#0F2A24]/8">
          {reviews.map((r) => (
            <li key={r.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-2 font-semibold text-[#0F2A24]">
                  <span className="inline-flex items-center gap-1" aria-label={`${r.rating} out of 5`}>
                    <Star aria-hidden="true" className="h-4 w-4 fill-[#F2B441] text-[#F2B441]" />
                    {r.rating}
                  </span>
                  {r.trip && <span className="font-normal text-[#0F2A24]/60">{r.trip}</span>}
                </p>
                <Chip>{r.status}</Chip>
              </div>
              <p className="mt-0.5 text-xs text-[#0F2A24]/50">Sent {formatDate(r.submittedAt)}</p>
              <p className="mt-2 line-clamp-4 text-sm leading-relaxed whitespace-pre-line text-[#0F2A24]/70">{r.text}</p>
            </li>
          ))}
        </ul>
      )}
    </AccountCard>
  );
}

/** The customer account page: details, password, enquiry history and reviews. */
export default function AccountPage() {
  const { user, status, signedIn } = useCustomerSession();
  const [account, setAccount] = useState(null);
  const [error, setError] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // The session hook's setter changes every render, so it is read through a ref here.
  const signedInRef = useRef(signedIn);
  useEffect(() => {
    signedInRef.current = signedIn;
  });

  const load = useCallback(async () => {
    setError("");
    try {
      setAccount(await getAccount());
    } catch (err) {
      if (err.code === "unauthorized") signedInRef.current(null);
      else setError(err.message);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") load();
  }, [status, load]);

  const signOut = async () => {
    setSigningOut(true);
    try {
      await signOutCustomer();
    } catch {}
    setAccount(null);
    signedIn(null);
    setSigningOut(false);
  };

  const firstName = (account?.profile.name ?? user?.name ?? "").split(" ")[0];

  return (
    <>
      <AccountBanner eyebrow="My account" title={status === "authenticated" && firstName ? `Hello, ${firstName}.` : "Your"} accent={status === "authenticated" && firstName ? "" : "account."}>
        {status === "authenticated" && (
          <div className="mt-6">
            <Button type="button" variant="outline" size="sm" onClick={signOut} disabled={signingOut}>
              <LogOut aria-hidden="true" className="h-4 w-4" />
              {signingOut ? "Signing out" : "Sign out"}
            </Button>
          </div>
        )}
      </AccountBanner>

      <div className="bg-[#F7F9F6] py-12 lg:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-5 sm:px-8">
          {status === "loading" || (status === "authenticated" && !account && !error) ? (
            <p className="flex items-center gap-2 text-sm text-[#0F2A24]/60">
              <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
              Loading your account
            </p>
          ) : status === "anonymous" ? (
            <AccountCard id="account-signin" title="Sign in to your account" description="See your enquiries, update your details and share a review of your trip.">
              <Button type="button" size="md" onClick={() => setAuthOpen(true)} aria-haspopup="dialog">
                Sign in or create an account
              </Button>
            </AccountCard>
          ) : error ? (
            <FormMessage tone="error">{error}</FormMessage>
          ) : (
            <>
              <ProfileSection key={account.profile.email} profile={account.profile} onSaved={(profile) => setAccount((a) => ({ ...a, profile }))} />
              <PasswordSection />
              <EnquiriesSection enquiries={account.enquiries} verified={account.profile.emailVerified} />
              <ReviewsSection reviews={account.reviews} verified={account.profile.emailVerified} onAdded={(review) => setAccount((a) => ({ ...a, reviews: [review, ...a.reviews] }))} />
            </>
          )}
        </div>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={(customer) => {
          signedIn(customer);
          setAuthOpen(false);
        }}
      />
    </>
  );
}
