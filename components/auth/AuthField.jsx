"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

/** Labelled input for the auth forms, with an inline error and an optional password visibility toggle. */
export default function AuthField({ id, label, type = "text", value, onChange, error, autoComplete, hint, inputRef, disabled }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-[#0F2A24]">
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          name={id}
          type={isPassword && visible ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`block h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-[#0F2A24] outline-none transition-[border-color,box-shadow] placeholder:text-[#0F2A24]/35 focus:ring-4 disabled:opacity-60 ${
            isPassword ? "pr-12" : ""
          } ${error ? "border-[#B42318] focus:ring-[#B42318]/15" : "border-[#0F2A24]/15 focus:border-[#2F7A55] focus:ring-[#2F7A55]/15"}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            aria-controls={id}
            className="absolute top-1/2 right-1.5 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-[#0F2A24]/55 transition-colors hover:bg-[#0F2A24]/5 hover:text-[#0F2A24] focus-visible:outline-2 focus-visible:outline-[#F2B441]"
          >
            {visible ? <EyeOff aria-hidden="true" className="h-4 w-4" /> : <Eye aria-hidden="true" className="h-4 w-4" />}
          </button>
        )}
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-[#0F2A24]/55">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}
