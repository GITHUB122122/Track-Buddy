"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal dialog: dimmed overlay, Escape and overlay click to close, focus trap,
 * focus restore and background scroll lock. size: "sm" | "md" | "lg".
 */
export default function Modal({ open, onClose, title, description, size = "md", children, footer }) {
  const uid = useId();
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Prefer an explicit target, then the first form field, then any control.
    const q = (sel) => panelRef.current?.querySelector(sel);
    (q("[data-autofocus]") ?? q("input, select, textarea") ?? q(FOCUSABLE))?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      if (e.shiftKey && document.activeElement === items[0]) (e.preventDefault(), items.at(-1).focus());
      else if (!e.shiftKey && document.activeElement === items.at(-1)) (e.preventDefault(), items[0].focus());
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      if (previous?.isConnected) previous.focus();
    };
  }, [open]);

  if (!open) return null;
  const width = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-2xl" }[size];

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 animate-[admin-fade_0.2s_ease-out] bg-[#0B1412]/60 backdrop-blur-[2px]" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        aria-describedby={description ? `${uid}-desc` : undefined}
        className={`relative flex max-h-[92dvh] w-full ${width} animate-[admin-pop_0.25s_cubic-bezier(0.22,1,0.36,1)] flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl motion-reduce:animate-none sm:rounded-2xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#0F2A24]/8 px-6 py-4">
          <div>
            <h2 id={`${uid}-title`} className="font-display text-lg font-semibold text-[#0F2A24]">
              {title}
            </h2>
            {description && (
              <p id={`${uid}-desc`} className="mt-0.5 text-sm text-[#0F2A24]/60">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[#0F2A24]/60 transition-colors hover:bg-[#0F2A24]/5 hover:text-[#0F2A24]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-[#0F2A24]/8 bg-[#F7F9F6] px-6 py-3.5">{footer}</div>}
      </div>
    </div>
  );
}
