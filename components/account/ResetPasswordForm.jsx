"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import AuthField from "@/components/auth/AuthField";
import { AccountCard, FormMessage, takeTokenFromUrl } from "@/components/account/AccountBanner";
import { checkResetLink, resetPassword } from "@/utils/customerAuth";

const STRONG = (v) => v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v);

/** Choose a new password with the single-use link from the reset email. */
export default function ResetPasswordForm() {
  const uid = useId();
  const [token, setToken] = useState("");
  const [state, setState] = useState("checking"); // checking | ready | invalid | done
  const [values, setValues] = useState({ password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const started = useRef(false); // the token is read and used once, even if the effect runs twice
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const found = takeTokenFromUrl();
    setToken(found);
    if (!found) return setState("invalid");
    checkResetLink(found)
      .then((valid) => setState(valid ? "ready" : "invalid"))
      .catch(() => setState("ready")); // the final submit still checks the link
  }, []);

  const set = (name) => (v) => {
    setValues((s) => ({ ...s, [name]: v }));
    setErrors(({ [name]: _removed, ...rest }) => rest);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const found = {};
    if (!STRONG(values.password)) found.password = "Use at least 8 characters, including a letter and a number.";
    if (values.confirm !== values.password) found.confirm = "Passwords do not match.";
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await resetPassword({ token, password: values.password });
      setState("done");
    } catch (err) {
      if (err.code === "invalid_token") setState("invalid");
      setErrors(err.fieldErrors ?? {});
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AccountCard id={`${uid}-title`} title={state === "done" ? "Password changed" : "Choose a new password"}>
      {state === "checking" && (
        <p className="flex items-center gap-2 text-sm text-[#0F2A24]/60">
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          Checking your link
        </p>
      )}
      {state === "invalid" && (
        <div className="space-y-4">
          <FormMessage tone="error">This reset link is invalid or has expired. Reset links work once and expire after 30 minutes.</FormMessage>
          <p className="text-sm text-[#0F2A24]/65">Request a new link from the sign in window on your account page.</p>
          <Button href="/account" size="md">
            Go to my account
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      )}
      {state === "done" && (
        <div className="space-y-4">
          <FormMessage>Your new password is saved. For your security you were signed out on every device, so please sign in again.</FormMessage>
          <Button href="/account" size="md">
            Sign in
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      )}
      {state === "ready" && (
        <form noValidate onSubmit={submit} className="space-y-4">
          <AuthField id={`${uid}-password`} label="New password" type="password" value={values.password} onChange={set("password")} error={errors.password} autoComplete="new-password" hint="At least 8 characters, including a letter and a number." disabled={busy} />
          <AuthField id={`${uid}-confirm`} label="Confirm new password" type="password" value={values.confirm} onChange={set("confirm")} error={errors.confirm} autoComplete="new-password" disabled={busy} />
          <div aria-live="polite">
            <FormMessage tone="error">{formError}</FormMessage>
          </div>
          <Button type="submit" size="md" disabled={busy} className="disabled:cursor-wait disabled:opacity-80">
            {busy ? (
              <>
                <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                Saving password
              </>
            ) : (
              "Save new password"
            )}
          </Button>
        </form>
      )}
    </AccountCard>
  );
}
