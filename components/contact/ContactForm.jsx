"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CalendarDays, ChevronDown, CircleCheck, MapPinned, Mountain, Package } from "lucide-react";
import { formatINR } from "@/utils/formatters";
import Button from "@/components/ui/Button";
import { submitEnquiry } from "@/components/contact/submitEnquiry";
import { DEPARTURE_SELECT_EVENT, TRIP_ENQUIRY_EVENT, takeTripEnquiry } from "@/utils/tripEnquiry";

// The trip of the detail page the form is on (TripEnquiry): the field the API validates it under,
// with the label and icon shown above the form. Departures (admin Departures) are separate.
const TRIPS = {
  package: { field: "package", title: "Selected package", Icon: Package },
  trek: { field: "trek", title: "Selected trek", Icon: Mountain },
  destination: { field: "destinationSlug", title: "Selected destination", Icon: MapPinned },
};
const TRIP_ERRORS = ["departure", ...Object.values(TRIPS).map((t) => t.field)];

const EMPTY = { name: "", email: "", phone: "", interest: "", destination: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER = ["name", "email", "phone", "interest", "destination", "message"];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address, like name@example.com.";
  if (!values.message.trim()) errors.message = "Please tell us a little about your travel plans.";
  return errors;
}

const inputBase =
  "block w-full rounded-xl border bg-[#F7F9F6] px-4 text-[15px] text-[#0F2A24] placeholder:text-[#0F2A24]/40 outline-none transition-[border-color,box-shadow] duration-200 focus:border-[#2F7A55] focus:bg-white focus:ring-4 focus:ring-[#2F7A55]/15";

export default function ContactForm({ content, departure = null, departureClosed = false, trip = null }) {
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  // trip: { kind: "package" | "trek" | "destination", id, label, duration, price, priceIndicative } of
  // the detail page the form is on; it stays selected. A departure (admin Departures), passed in or
  // chosen on the trek page, replaces it until removed. Both are sent with the enquiry.
  const pageTrip = trip && TRIPS[trip.kind] && trip.id ? trip : null;
  const [selected, setSelected] = useState(departure ?? pageTrip);
  const [departureNote, setDepartureNote] = useState(
    departureClosed ? "The departure you chose is no longer open for enquiries. You can still send a general enquiry." : ""
  );
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null); // null | "submitting" | "sent" | "rate-limited" | "error"
  const [fromPlanner, setFromPlanner] = useState(false); // message prefilled by Build My Trip

  const id = (name) => `${uid}-${name}`;

  // Prefill the message from the Build My Trip planner, on arrival or when already on this page.
  useEffect(() => {
    const prefill = () => {
      const message = takeTripEnquiry();
      if (!message) return;
      setValues((v) => ({ ...v, message }));
      setFromPlanner(true);
    };
    prefill();
    window.addEventListener(TRIP_ENQUIRY_EVENT, prefill);
    return () => window.removeEventListener(TRIP_ENQUIRY_EVENT, prefill);
  }, []);

  // "Enquire" on a departure card of this trek page.
  useEffect(() => {
    const choose = (e) => {
      if (!e.detail?.id) return;
      setSelected({ ...e.detail, kind: "departure" });
      setDepartureNote("");
    };
    window.addEventListener(DEPARTURE_SELECT_EVENT, choose);
    return () => window.removeEventListener(DEPARTURE_SELECT_EVENT, choose);
  }, []);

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
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = FIELD_ORDER.find((name) => found[name]);
    if (firstInvalid) {
      setStatus(null);
      formRef.current?.querySelector(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }
    setStatus("submitting");
    const kind = fromPlanner ? "build-my-trip" : "contact";
    const choice = selected ? { [TRIPS[selected.kind]?.field ?? "departure"]: selected.id } : {};
    const result = await submitEnquiry(kind === "contact" ? { ...values, ...choice } : values, kind);
    if (result.ok) {
      setValues(EMPTY);
      setTouched({});
      setFromPlanner(false);
      // The page's own trip stays selected, ready for another enquiry.
      setSelected(pageTrip);
      setDepartureNote("");
    } else if (TRIP_ERRORS.some((field) => result.fieldErrors?.[field])) {
      // Sold out, cancelled or unpublished since the page loaded: keep the message, drop the selection
      // (a departure falls back to the page's trip).
      setSelected(selected?.kind === "departure" && result.fieldErrors.departure ? pageTrip : null);
      setDepartureNote(TRIP_ERRORS.map((field) => result.fieldErrors[field]).find(Boolean));
      setStatus(null);
      return;
    } else if (result.fieldErrors) setErrors(result.fieldErrors);
    setStatus(result.ok ? "sent" : result.reason === "rate-limited" ? "rate-limited" : "error");
  };

  const fieldProps = (name, required) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: update(name),
    onBlur: blur(name),
    required,
    "aria-required": required || undefined,
    "aria-invalid": errors[name] && touched[name] ? true : undefined,
    "aria-describedby": errors[name] && touched[name] ? `${id(name)}-error` : undefined,
  });

  const borderFor = (name) =>
    errors[name] && touched[name] ? "border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15" : "border-[#0F2A24]/15";

  const label = (name, children, optional = false) => (
    <label htmlFor={id(name)} className="mb-2 block text-sm font-semibold text-[#0F2A24]">
      {children}
      {optional ? (
        <span className="ml-1 font-normal text-[#0F2A24]/50">(optional)</span>
      ) : (
        <span aria-hidden="true" className="ml-0.5 text-[#2F7A55]">
          *
        </span>
      )}
    </label>
  );

  const errorText = (name) =>
    errors[name] && touched[name] ? (
      <p id={`${id(name)}-error`} className="mt-1.5 text-[13px] font-medium text-[#B42318]">
        {errors[name]}
      </p>
    ) : null;

  const select = (name, placeholder, options, optional = true) => (
    <div>
      {label(name, name === "interest" ? "Interested in" : "Preferred destination", optional)}
      <div className="relative">
        <select
          {...fieldProps(name, false)}
          className={`${inputBase} ${borderFor(name)} h-12 appearance-none pr-11 ${values[name] ? "" : "text-[#0F2A24]/45"}`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-[#0F2A24]">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#0F2A24]/50" />
      </div>
    </div>
  );

  return (
    <div
      id="enquiry"
      className="scroll-mt-28 rounded-[24px] border border-[#0F2A24]/8 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(15,42,36,0.55)] sm:p-8 lg:p-10"
    >
      <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#0F2A24] sm:text-[28px]">{content.heading}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#0F2A24]/65 sm:text-base">{content.text}</p>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-7 space-y-5" aria-describedby={`${uid}-required-note`}>
        <p id={`${uid}-required-note`} className="text-[13px] text-[#0F2A24]/55">
          Fields marked <span className="text-[#2F7A55]">*</span> are required.
        </p>

        {selected && TRIPS[selected.kind] && !fromPlanner && (
          <div className="rounded-xl border border-[#2F7A55]/30 bg-[#2F7A55]/8 p-4">
            <p className="flex gap-3 text-sm leading-relaxed text-[#0F2A24]">
              {(() => {
                const { Icon } = TRIPS[selected.kind];
                return <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7A55]" />;
              })()}
              <span>
                <span className="block font-semibold">{TRIPS[selected.kind].title}</span>
                {selected.label}
                {selected.duration && <span className="block text-[13px] text-[#0F2A24]/65">{selected.duration}</span>}
                {selected.price > 0 && (
                  <span className="block text-[13px] text-[#0F2A24]/65">
                    {selected.priceIndicative ? "Indicative price from " : "From "}
                    {formatINR(selected.price)} per person
                  </span>
                )}
              </span>
            </p>
          </div>
        )}
        {selected && !TRIPS[selected.kind] && !fromPlanner && (
          <div className="flex items-start justify-between gap-4 rounded-xl border border-[#2F7A55]/30 bg-[#2F7A55]/8 p-4">
            <p className="flex gap-3 text-sm leading-relaxed text-[#0F2A24]">
              <CalendarDays aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7A55]" />
              <span>
                <span className="block font-semibold">Selected departure</span>
                {selected.label}
                <span className="block text-[13px] text-[#0F2A24]/65">
                  {formatINR(selected.price)} per person · {selected.seatsLeft} {selected.seatsLeft === 1 ? "seat" : "seats"} left
                </span>
              </span>
            </p>
            <button type="button" onClick={() => setSelected(pageTrip)} className="shrink-0 text-sm font-semibold text-[#2F7A55] underline-offset-4 hover:underline">
              Remove
            </button>
          </div>
        )}
        {departureNote && (
          <p role="alert" className="rounded-xl border border-[#B42318]/30 bg-[#B42318]/5 p-4 text-sm text-[#B42318]">
            {departureNote}
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            {label("name", "Full name")}
            <input type="text" autoComplete="name" placeholder="Enter your full name" {...fieldProps("name", true)} className={`${inputBase} ${borderFor("name")} h-12`} />
            {errorText("name")}
          </div>
          <div>
            {label("email", "Email address")}
            <input type="email" autoComplete="email" placeholder="Enter your email address" {...fieldProps("email", true)} className={`${inputBase} ${borderFor("email")} h-12`} />
            {errorText("email")}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            {label("phone", "Phone number", true)}
            <input type="tel" autoComplete="tel" placeholder="Enter your phone number" {...fieldProps("phone", false)} className={`${inputBase} ${borderFor("phone")} h-12`} />
          </div>
          {select("interest", "Select an experience", content.interests)}
        </div>

        {select("destination", "Select a destination", content.destinations)}

        <div>
          {label("message", "Your message")}
          <textarea rows={5} placeholder="Tell us about your travel plans..." {...fieldProps("message", true)} className={`${inputBase} ${borderFor("message")} min-h-[140px] resize-y py-3`} />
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
