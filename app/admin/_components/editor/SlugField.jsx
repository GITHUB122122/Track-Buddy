"use client";

import { RotateCcw } from "lucide-react";
import { inputClass } from "@/app/admin/_components/editor/editorUtils";

// Keeps typed slugs URL safe while still letting a trailing hyphen through mid typing.
const cleanTyped = (text) =>
  text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-");

/**
 * URL slug generated from another field (e.g. the name) until the admin edits it by hand.
 * `manual` and `onReset` come from ContentEditor, which keeps the slug in sync while auto.
 */
export default function SlugField({ id, field, value, onChange, manual, onReset, invalid, describedBy }) {
  return (
    <div>
      <div
        className={`flex h-10 items-stretch overflow-hidden rounded-lg border bg-white focus-within:ring-4 ${
          invalid ? "border-[#B42318] focus-within:ring-[#B42318]/15" : "border-[#0F2A24]/15 focus-within:border-[#2F7A55] focus-within:ring-[#2F7A55]/15"
        }`}
      >
        <span className="hidden items-center border-r border-[#0F2A24]/10 bg-[#F7F9F6] px-3 text-sm text-[#0F2A24]/50 sm:flex">{field.prefix}</span>
        <input
          id={id}
          type="text"
          value={value ?? ""}
          onChange={(e) => onChange(cleanTyped(e.target.value), { manual: true })}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          spellCheck={false}
          placeholder="generated-from-the-name"
          className="min-w-0 flex-1 px-3 text-sm text-[#0F2A24] outline-none placeholder:text-[#0F2A24]/35"
        />
      </div>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-xs text-[#0F2A24]/55">
        {manual ? "Edited by hand." : "Generated automatically from the name. Edit it to customise."}
        {manual && (
          <button type="button" onClick={onReset} className="inline-flex items-center gap-1 font-semibold text-[#2F7A55] hover:underline">
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            Generate from name again
          </button>
        )}
      </p>
    </div>
  );
}
