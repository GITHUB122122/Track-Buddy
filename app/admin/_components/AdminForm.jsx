"use client";

import { useEffect, useId, useState } from "react";
import ImageManager from "@/app/admin/_components/editor/ImageManager";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/[^\s.]+\.[^\s]+$/i;

const inputClass =
  "block w-full rounded-lg border bg-white px-3 text-sm text-[#0F2A24] outline-none transition-[border-color,box-shadow] placeholder:text-[#0F2A24]/35 focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15";

function validate(fields, values) {
  const errors = {};
  for (const field of fields) {
    const raw = values[field.name];
    const value = field.type === "image" ? (raw ? "set" : "") : String(raw ?? "").trim();
    if (field.required && !value) errors[field.name] = field.type === "image" ? `Add a ${field.label.toLowerCase()}.` : `${field.label} is required.`;
    else if (field.type === "email" && value && !EMAIL.test(value)) errors[field.name] = "Enter a valid email address.";
    else if (field.type === "url" && value && !URL_PATTERN.test(value)) errors[field.name] = "Enter a full web address starting with https://";
  }
  return errors;
}

/**
 * Config-driven form used by every add/edit modal.
 * fields: [{ name, label, type, options?, required?, placeholder?, full?, help? }]
 * type: text | email | url | tel | number | date | select | textarea | image (drag and drop, value { url, name, alt })
 * Renders inside a <form id={formId}> so a modal footer button can submit it.
 */
export default function AdminForm({ formId, fields, initialValues = {}, onSubmit, serverErrors }) {
  const uid = useId();
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, initialValues[f.name] ?? ""])));
  const [errors, setErrors] = useState({});

  // Validation messages returned by the server appear next to their fields.
  useEffect(() => {
    if (serverErrors && Object.keys(serverErrors).length) setErrors((e) => ({ ...e, ...serverErrors }));
  }, [serverErrors]);

  const id = (name) => `${uid}-${name}`;
  const set = (name) => (e) => {
    const next = { ...values, [name]: e?.target ? e.target.value : e };
    setValues(next);
    if (errors[name]) setErrors(validate(fields, next));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(fields, values);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) return document.getElementById(id(first.name))?.focus();
    onSubmit(values);
  };

  return (
    <form id={formId} noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => {
        const err = errors[field.name];
        const common = {
          id: id(field.name),
          name: field.name,
          value: values[field.name],
          onChange: set(field.name),
          required: field.required,
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id(field.name)}-err` : field.help ? `${id(field.name)}-help` : undefined,
          className: `${inputClass} ${err ? "border-[#B42318]" : "border-[#0F2A24]/15"} ${field.type === "textarea" ? "min-h-[96px] resize-y py-2" : "h-10"}`,
        };
        return (
          <div key={field.name} className={field.full || field.type === "textarea" || field.type === "image" ? "sm:col-span-2" : ""}>
            <label htmlFor={id(field.name)} className="mb-1.5 block text-[13px] font-semibold text-[#0F2A24]">
              {field.label}
              {field.required && <span aria-hidden="true" className="ml-0.5 text-[#2F7A55]">*</span>}
            </label>
            {field.type === "image" ? (
              <ImageManager id={id(field.name)} value={values[field.name] || null} onChange={set(field.name)} compact invalid={!!err} describedBy={common["aria-describedby"]} />
            ) : field.type === "select" ? (
              <select {...common}>
                <option value="">Select {field.label.toLowerCase()}</option>
                {field.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea {...common} rows={4} placeholder={field.placeholder} />
            ) : (
              <input {...common} type={field.type} placeholder={field.placeholder} />
            )}
            {err ? (
              <p id={`${id(field.name)}-err`} className="mt-1 text-xs font-medium text-[#B42318]">
                {err}
              </p>
            ) : (
              field.help && (
                <p id={`${id(field.name)}-help`} className="mt-1 text-xs text-[#0F2A24]/50">
                  {field.help}
                </p>
              )
            )}
          </div>
        );
      })}
    </form>
  );
}
