"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { AccountCard, FormMessage, takeTokenFromUrl } from "@/components/account/AccountBanner";
import { confirmEmail } from "@/utils/customerAuth";

/** Confirms the customer's email with the single-use link from the confirmation email. */
export default function VerifyEmailStatus() {
  const uid = useId();
  const [state, setState] = useState({ status: "checking", message: "" });

  const started = useRef(false); // the token is read and used once, even if the effect runs twice
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const token = takeTokenFromUrl();
    if (!token) return setState({ status: "error", message: "This confirmation link is incomplete. Please open the link from your email again." });
    confirmEmail(token)
      .then(() => setState({ status: "done", message: "" }))
      .catch((err) => setState({ status: "error", message: err.message }));
  }, []);

  return (
    <AccountCard id={`${uid}-title`} title={state.status === "done" ? "Email confirmed" : "Confirming your email"}>
      {state.status === "checking" ? (
        <p className="flex items-center gap-2 text-sm text-[#0F2A24]/60">
          <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin motion-reduce:animate-none" />
          Confirming your email address
        </p>
      ) : (
        <div className="space-y-4">
          {state.status === "done" ? (
            <FormMessage>Thank you. Your email address is confirmed, so you can now see your enquiries and write reviews.</FormMessage>
          ) : (
            <FormMessage tone="error">{state.message}</FormMessage>
          )}
          <Button href="/account" size="md">
            Go to my account
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </div>
      )}
    </AccountCard>
  );
}
