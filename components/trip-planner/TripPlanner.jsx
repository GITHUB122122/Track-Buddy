"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Pencil, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { buildTripMessage, saveTripEnquiry } from "@/utils/tripEnquiry";
import motion from "@/components/trip-planner/tripPlanner.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Multi-step trip planner modal. config: see data/tripPlanner.js.
 * Selections persist while moving between steps and when the modal is closed and reopened;
 * they reset after the enquiry is handed to the Contact page.
 * The final button only prefills the Contact page form; nothing is sent from here.
 */
export default function TripPlanner({ open, onClose, config }) {
  const { steps } = config;
  const uid = useId();
  const router = useRouter();
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const returnFocus = useRef(null);
  const [step, setStep] = useState(0); // steps.length = summary
  const [answers, setAnswers] = useState({});

  const isSummary = step === steps.length;
  const current = steps[step];
  const progress = Math.round((Math.min(step + 1, steps.length) / steps.length) * 100);

  // Latest onClose without re-running the open effect when the parent re-renders.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // Scroll lock, Escape to close, focus capture and restore.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      if (returnFocus.current?.isConnected) returnFocus.current.focus();
    };
  }, [open]);

  // Move focus to the step title on open and on every step change.
  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open, step]);

  if (!open) return null;

  // Keep Tab inside the dialog.
  const trapFocus = (e) => {
    if (e.key !== "Tab") return;
    const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === titleRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const choose = (value) => setAnswers((a) => ({ ...a, [current.id]: value }));

  const send = () => {
    saveTripEnquiry(buildTripMessage(steps, answers));
    setStep(0);
    setAnswers({});
    onClose();
    router.push("/contact#enquiry");
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div aria-hidden="true" onClick={onClose} className={`absolute inset-0 bg-[#0B1412]/70 backdrop-blur-sm ${motion.overlay}`} />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-heading`}
        onKeyDown={trapFocus}
        className={`relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] bg-[#F7F9F6] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:rounded-[28px] ${motion.dialog}`}
      >
        {/* Header */}
        <div className="border-b border-[#0F2A24]/10 bg-white px-6 pt-6 pb-5 sm:px-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id={`${uid}-heading`} className="font-display text-2xl leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-[1.75rem]">
                {config.heading} <em className="font-normal italic text-[#2F7A55]">{config.accent}</em>
              </h2>
              <p className="mt-1 text-sm text-[#0F2A24]/60">{config.intro}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close trip planner"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#0F2A24]/15 text-[#0F2A24] transition-colors hover:border-[#0F2A24] hover:bg-[#0F2A24] hover:text-[#F2B441] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div
              role="progressbar"
              aria-label="Trip planner progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={isSummary ? 100 : progress}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#0F2A24]/10"
            >
              <div className="h-full rounded-full bg-[#F2B441] transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${isSummary ? 100 : progress}%` }} />
            </div>
            <p className="shrink-0 text-xs font-semibold tracking-wider text-[#0F2A24]/60 uppercase tabular-nums">
              {isSummary ? "Summary" : `Step ${step + 1} of ${steps.length}`}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {!isSummary ? (
            <fieldset key={current.id} className={motion.step}>
              <legend ref={titleRef} tabIndex={-1} className="font-display text-lg font-semibold text-[#0F2A24] outline-none sm:text-xl">
                {current.title}
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {current.options.map((option) => {
                  const selected = answers[current.id] === option;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border bg-white px-4 py-3.5 text-[15px] font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#F2B441] ${
                        selected ? "border-[#0F2A24] text-[#0F2A24] shadow-[0_8px_20px_-14px_rgba(15,42,36,0.6)]" : "border-[#0F2A24]/12 text-[#0F2A24]/80 hover:border-[#0F2A24]/40"
                      }`}
                    >
                      <input type="radio" name={`${uid}-${current.id}`} value={option} checked={selected} onChange={() => choose(option)} className="sr-only" />
                      {option}
                      <span
                        aria-hidden="true"
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                          selected ? "border-[#0F2A24] bg-[#0F2A24] text-[#F2B441]" : "border-[#0F2A24]/25"
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : (
            <div className={motion.step}>
              <h3 ref={titleRef} tabIndex={-1} className="font-display text-lg font-semibold text-[#0F2A24] outline-none sm:text-xl">
                {config.summary.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#0F2A24]/60">{config.summary.text}</p>
              <dl className="mt-5 divide-y divide-[#0F2A24]/10 rounded-2xl border border-[#0F2A24]/10 bg-white px-5">
                {steps.map((s) => (
                  <div key={s.id} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-[#0F2A24]/60">{s.summaryLabel}</dt>
                    <dd className="text-right text-[15px] font-semibold text-[#0F2A24]">{answers[s.id]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F2A24]/10 bg-white px-6 py-4 sm:px-8">
          {isSummary ? (
            <>
              <Button variant="outlineDark" onClick={() => setStep(0)} type="button">
                <Pencil aria-hidden="true" className="h-4 w-4" />
                {config.summary.edit}
              </Button>
              <Button onClick={send} type="button">
                {config.summary.send}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Button variant="outlineDark" onClick={() => setStep((s) => s - 1)} type="button" disabled={step === 0} className="disabled:pointer-events-none disabled:opacity-40">
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                Back
              </Button>
              <Button onClick={() => setStep((s) => s + 1)} type="button" disabled={!answers[current.id]} className="disabled:pointer-events-none disabled:opacity-40">
                {step === steps.length - 1 ? "Review" : "Continue"}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
