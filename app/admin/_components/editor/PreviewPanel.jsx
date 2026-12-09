"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, Info, Monitor, Smartphone, X } from "lucide-react";

export const PREVIEW_KEY = "__tripophilePreview";

const modes = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "mobile", label: "Mobile", icon: Smartphone },
];

/**
 * Shows unsaved or draft content in a same-origin frame (/admin/preview), so the public page
 * components render with real desktop or mobile breakpoints. The data, including local image URLs,
 * is handed over through this window; nothing is stored or sent anywhere.
 *
 * layout "page": inside the editor, below the admin header, with a Back to Editor button.
 * layout "overlay": full screen above any admin page (used by View on draft content), with Close.
 */
export default function PreviewPanel({ type, data, title, onBack, layout = "page" }) {
  const [mode, setMode] = useState("desktop");
  const frameRef = useRef(null);
  const backRef = useRef(null);
  const overlay = layout === "overlay";
  const onBackRef = useRef(onBack);
  useEffect(() => {
    onBackRef.current = onBack;
  });

  // Make the content available before the frame's scripts read it.
  useLayoutEffect(() => {
    window[PREVIEW_KEY] = { type, data };
    frameRef.current?.contentWindow?.postMessage({ type: "tripophile-preview-update" }, window.location.origin);
  }, [type, data]);
  useLayoutEffect(() => () => delete window[PREVIEW_KEY], []);

  useEffect(() => {
    backRef.current?.focus();
    if (!overlay) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onBackRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [overlay]);

  const toolbar = (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <button
          ref={backRef}
          type="button"
          onClick={onBack}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg bg-[#0F2A24] px-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a3d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
        >
          {overlay ? <X aria-hidden="true" className="h-4 w-4" /> : <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
          {overlay ? "Close Preview" : "Back to Editor"}
        </button>
        <div className="min-w-0">
          <h1 className="truncate font-display text-base font-bold text-[#0F2A24]">Preview: {title}</h1>
          <p className="flex items-center gap-1 text-xs text-[#0F2A24]/55">
            <Info aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            Not published. Links are disabled in the preview.
          </p>
        </div>
      </div>
      <div role="radiogroup" aria-label="Preview size" className="inline-flex shrink-0 self-start rounded-lg border border-[#0F2A24]/12 bg-white p-0.5 sm:self-auto">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm font-semibold transition-colors ${
              mode === m.id ? "bg-[#0F2A24] text-white" : "text-[#0F2A24]/65 hover:text-[#0F2A24]"
            }`}
          >
            <m.icon aria-hidden="true" className="h-4 w-4" />
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );

  const frameHeight = overlay ? "h-full" : "h-[calc(100dvh-12rem)] min-h-[560px]";
  const frame = (
    <div className={`${mode === "mobile" ? "flex justify-center" : ""} ${overlay ? "min-h-0 flex-1 p-3 sm:p-5" : ""}`}>
      <iframe
        ref={frameRef}
        src="/admin/preview"
        title={`${mode === "mobile" ? "Mobile" : "Desktop"} preview of ${title}`}
        className={`block bg-white transition-[width] duration-300 ${
          mode === "mobile"
            ? `${overlay ? "h-full" : "h-[780px] max-h-[calc(100dvh-12rem)] min-h-[520px]"} w-[390px] max-w-full rounded-[32px] border-[10px] border-[#0F2A24] shadow-[0_30px_60px_-30px_rgba(15,42,36,0.6)]`
            : `${frameHeight} w-full rounded-xl border border-[#0F2A24]/10 shadow-[0_1px_2px_rgba(15,42,36,0.04)]`
        }`}
      />
    </div>
  );

  if (overlay) {
    return (
      <div role="dialog" aria-modal="true" aria-label={`Preview of ${title}`} className="fixed inset-0 z-[80] flex animate-[admin-fade_0.2s_ease-out] flex-col bg-[#F4F6F3]">
        <div className="border-b border-[#0F2A24]/8 bg-white px-4 py-3 sm:px-6">{toolbar}</div>
        {frame}
      </div>
    );
  }

  return (
    <div className="animate-[admin-fade_0.25s_ease-out]">
      <div className="relative z-30 -mx-4 -mt-6 mb-5 border-b border-[#0F2A24]/8 bg-[#F4F6F3]/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 md:sticky md:top-16 lg:-mx-8 lg:px-8">
        {toolbar}
      </div>
      {frame}
    </div>
  );
}
