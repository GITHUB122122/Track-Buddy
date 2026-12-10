"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, CircleCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import { submitEnquiry } from "@/components/contact/submitEnquiry";

// Mirrors the Contact page form (components/contact/ContactForm.jsx): same styles, validation and
// confirmation. Submissions are stored through submitEnquiry() (app/api/enquiries) for the admin inbox.

const EMPTY = { name: "", organization: "", email: "", phone: "", partnershipType: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER = ["name", "organization", "email", "phone", "partnershipType", "message"];
const REQUIRED = ["name", "organization", "email", "partnershipType", "message"];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.organization.trim()) errors.organization = "Please enter your organization name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address, like name@example.com.";
  if (!values.partnershipType) errors.partnershipType = "Please select a partnership type.";
  if (!values.message.trim()) errors.message = "Please tell us a little about the partnership you have in mind.";
  return errors;
}

const inputBase =
  "block w-full rounded-xl border bg-[#F7F9F6] px-4 text-[15px] text-[#0F2A24] placeholder:text-[#0F2A24]/40 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#2F7A55] focus:bg-white focus:ring-4 focus:ring-[#2F7A55]/15";

export default function PartnerForm({ content }) {
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // null | "submitting" | "sent" | "rate-limited" | "error"

  const id = (name) => `${uid}-${name}`;

  const update = (name) => (e) => {
    const next = { ...values, [name]: e.target.value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
    if (status && status !== "submitting") setStatus(null);
  };

  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(REQUIRED.map((name) => [name, true])));
    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      setStatus(null);
      formRef.current?.querySelector(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }
    setStatus("submitting");
    const result = await submitEnquiry(values, "partnership");
    if (result.ok) {
      setValues(EMPTY);
      setTouched({});
    } else if (result.fieldErrors) setErrors(result.fieldErrors);
    setStatus(result.ok ? "sent" : result.reason === "rate-limited" ? "rate-limited" : "error");
  };

  const invalid = (name) => errors[name] && touched[name];

  const fieldProps = (name) => {
    const required = REQUIRED.includes(name);
    return {
      id: id(name),
      name,
      value: values[name],
      onChange: update(name),
      onBlur: blur(name),
      required,
      "aria-required": required || undefined,
      "aria-invalid": invalid(name) ? true : undefined,
      "aria-describedby": invalid(name) ? `${id(name)}-error` : undefined,
    };
  };

  const borderFor = (name) => (invalid(name) ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15" : "border-[#0F2A24]/15");

  const label = (name, children) => (
    <label htmlFor={id(name)} className="mb-2 block text-sm font-semibold text-[#0F2A24]">
      {children}
      {REQUIRED.includes(name) ? (
        <span aria-hidden="true" className="ml-0.5 text-[#2F7A55]">
          *
        </span>
      ) : (
        <span className="ml-1 font-normal text-[#0F2A24]/50">(optional)</span>
      )}
    </label>
  );

  const errorText = (name) =>
    invalid(name) ? (
      <p id={`${id(name)}-error`} className="mt-1.5 text-[13px] font-medium text-[#B42318]">
        {errors[name]}
      </p>
    ) : null;

  const input = (name, text, type, autoComplete, placeholder) => (
    <div>
      {label(name, text)}
      <input type={type} autoComplete={autoComplete} placeholder={placeholder} {...fieldProps(name)} className={`${inputBase} ${borderFor(name)} h-12`} />
      {errorText(name)}
    </div>
  );

  return (
    <div
      id="partner-enquiry"
      className="scroll-mt-28 rounded-[24px] border border-[#0F2A24]/8 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(15,42,36,0.55)] sm:p-8"
    >
      <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-[28px]">{content.heading}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#0F2A24]/65 sm:text-base">{content.text}</p>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-6 space-y-5" aria-describedby={`${uid}-required-note`}>
        <p id={`${uid}-required-note`} className="text-[13px] text-[#0F2A24]/55">
          Fields marked <span className="text-[#2F7A55]">*</span> are required.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          {input("name", "Full name", "text", "name", "Enter your full name")}
          {input("organization", "Organization", "text", "organization", "Enter your organization name")}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {input("email", "Email address", "email", "email", "Enter your email address")}
          {input("phone", "Phone number", "tel", "tel", "Enter your phone number")}
        </div>

        <div>
          {label("partnershipType", "Partnership type")}
          <div className="relative">
            <select
              {...fieldProps("partnershipType")}
              className={`${inputBase} ${borderFor("partnershipType")} h-12 appearance-none pr-11 ${values.partnershipType ? "" : "text-[#0F2A24]/45"}`}
            >
              <option value="">Select a partnership type</option>
              {content.partnershipTypes.map((option) => (
                <option key={option} value={option} className="text-[#0F2A24]">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/50" />
          </div>
          {errorText("partnershipType")}
        </div>

        <div>
          {label("message", "Your message")}
          <textarea
            rows={4}
            placeholder="Tell us about your organization and the partnership you have in mind..."
            {...fieldProps("message")}
            className={`${inputBase} ${borderFor("message")} min-h-[120px] resize-y py-3`}
          />
          {errorText("message")}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
          {content.submitLabel}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Button>

        <div role="status" aria-live="polite">
          {status === "sent" && (
            <p className="flex gap-3 rounded-xl border border-[#2F7A55]/30 bg-[#2F7A55]/8 p-4 text-sm leading-relaxed text-[#0F2A24]">
              <CircleCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7A55]" />
              <span>
                <strong className="font-semibold">Thank you, your enquiry has been received.</strong> Our team will get back to you by email or phone.
              </span>
            </p>
          )}
          {status === "rate-limited" && (
            <p className="rounded-xl border border-[#B42318]/30 bg-[#B42318]/5 p-4 text-sm text-[#B42318]">
              We have received several enquiries from your connection. Please wait a few minutes or contact us by phone or email.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-xl border border-[#B42318]/30 bg-[#B42318]/5 p-4 text-sm text-[#B42318]">
              Something went wrong and your enquiry was not sent. Please try again or contact us by phone or email.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
