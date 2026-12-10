"use client";

import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import AdminButton from "@/app/admin/_components/AdminButton";
import { useAdminStore } from "@/app/admin/_lib/AdminStore";

const sections = [
  {
    id: "company",
    title: "Company information",
    description: "How the business is named and introduced.",
    fields: [
      { name: "name", label: "Company name", required: true },
      { name: "tagline", label: "Tagline" },
      { name: "about", label: "Short introduction", type: "textarea", full: true },
    ],
  },
  {
    id: "contact",
    title: "Contact details",
    description: "Shown in the footer and on the Contact page.",
    fields: [
      { name: "phone", label: "Phone", type: "tel" },
      { name: "whatsapp", label: "WhatsApp number", type: "tel" },
      { name: "email", label: "Contact email", type: "email" },
      { name: "address", label: "Address", full: true },
    ],
  },
  {
    id: "social",
    title: "Social links",
    description: "Profile URLs for the footer icons. Leave empty to hide an icon.",
    fields: [
      { name: "instagram", label: "Instagram", type: "url" },
      { name: "facebook", label: "Facebook", type: "url" },
      { name: "youtube", label: "YouTube", type: "url" },
      { name: "linkedin", label: "LinkedIn", type: "url" },
      { name: "x", label: "X", type: "url" },
    ],
  },
  {
    id: "website",
    title: "Website configuration",
    description: "Defaults for search engines and where enquiries are sent.",
    fields: [
      { name: "metaTitle", label: "Default page title", full: true },
      { name: "metaDescription", label: "Default meta description", type: "textarea", full: true },
      { name: "enquiryEmail", label: "Enquiry notification email", type: "email", full: true },
    ],
    switches: [{ name: "maintenanceMode", label: "Maintenance mode", text: "Saved for later use. The website does not switch to a maintenance notice yet." }],
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^https?:\/\/[^\s.]+\.[^\s]+$/i;

function validate(values) {
  const errors = {};
  sections.forEach((section) =>
    section.fields.forEach((f) => {
      const v = String(values[section.id][f.name] ?? "").trim();
      const key = `${section.id}.${f.name}`;
      if (f.required && !v) errors[key] = `${f.label} is required.`;
      else if (f.type === "email" && v && !EMAIL.test(v)) errors[key] = "Enter a valid email address.";
      else if (f.type === "url" && v && !URL_PATTERN.test(v)) errors[key] = "Enter a full web address starting with https://";
    })
  );
  return errors;
}

const toggles = [
  { name: "newEnquiry", label: "New enquiry alerts", text: "Notify when a new enquiry is received." },
  { name: "newReview", label: "Review moderation alerts", text: "Notify when a review is waiting for approval." },
  { name: "weeklySummary", label: "Weekly summary", text: "A weekly digest of enquiries and content changes." },
];

const inputClass =
  "block w-full rounded-lg border border-[#0F2A24]/15 bg-white px-3 text-sm text-[#0F2A24] outline-none transition-[border-color,box-shadow] placeholder:text-[#0F2A24]/35 focus:border-[#2F7A55] focus:ring-4 focus:ring-[#2F7A55]/15";

/** Settings screen, saved to MongoDB. Contact details, social links and page defaults update the website. */
export default function SettingsForm() {
  const { data, saveSettings, notify } = useAdminStore();
  const [values, setValues] = useState(data.settings);
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState(false);

  const set = (section, name, value) => {
    setValues((v) => ({ ...v, [section]: { ...v[section], [name]: value } }));
    setErrors(({ [`${section}.${name}`]: _removed, ...rest }) => rest);
    setDirty(true);
  };

  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (saving) return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(first.replace(".", "-"))?.focus();
    setSaving(true);
    try {
      const saved = await saveSettings(values);
      setValues(saved);
      setDirty(false);
      notify("Settings saved. The website shows the new details on the next page visit.");
    } catch (err) {
      notify(err.message, "error");
      if (err.fieldErrors) setErrors(err.fieldErrors);
    } finally {
      setSaving(false);
    }
  };

  const switchRow = (section, t) => {
    const on = !!values[section][t.name];
    return (
      <div key={t.name} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
        <div>
          <p id={`${t.name}-label`} className="text-sm font-semibold text-[#0F2A24]">
            {t.label}
          </p>
          <p className="text-xs text-[#0F2A24]/55">{t.text}</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={`${t.name}-label`}
          onClick={() => set(section, t.name, !on)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441] ${on ? "bg-[#2F7A55]" : "bg-[#0F2A24]/20"}`}
        >
          <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : ""}`} />
        </button>
      </div>
    );
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      {sections.map((section) => (
        <fieldset key={section.id} className="grid gap-5 rounded-xl border border-[#0F2A24]/8 bg-white p-5 shadow-[0_1px_2px_rgba(15,42,36,0.04)] lg:grid-cols-[240px_1fr]">
          <div>
            <legend className="font-display text-base font-semibold text-[#0F2A24]">{section.title}</legend>
            <p className="mt-1 text-sm text-[#0F2A24]/55">{section.description}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {section.fields.map((field) => {
              const id = `${section.id}-${field.name}`;
              const err = errors[`${section.id}.${field.name}`];
              const props = {
                id,
                value: values[section.id][field.name] ?? "",
                onChange: (e) => set(section.id, field.name, e.target.value),
                "aria-invalid": err ? true : undefined,
                "aria-describedby": err ? `${id}-err` : undefined,
              };
              return (
                <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
                  <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold text-[#0F2A24]">
                    {field.label}
                    {field.required && <span aria-hidden="true" className="ml-0.5 text-[#2F7A55]">*</span>}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea {...props} rows={3} className={`${inputClass} resize-y py-2`} />
                  ) : (
                    <input {...props} type={field.type ?? "text"} placeholder={field.type === "url" ? "https://" : undefined} className={`${inputClass} h-10`} />
                  )}
                  {err && (
                    <p id={`${id}-err`} className="mt-1 text-xs font-medium text-[#B42318]">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
            {section.switches && <div className="sm:col-span-2">{section.switches.map((t) => switchRow(section.id, t))}</div>}
          </div>
        </fieldset>
      ))}

      <fieldset className="grid gap-5 rounded-xl border border-[#0F2A24]/8 bg-white p-5 shadow-[0_1px_2px_rgba(15,42,36,0.04)] lg:grid-cols-[240px_1fr]">
        <div>
          <legend className="font-display text-base font-semibold text-[#0F2A24]">Notifications</legend>
          <p className="mt-1 text-sm text-[#0F2A24]/55">Choose which admin alerts to receive.</p>
        </div>
        <div className="divide-y divide-[#0F2A24]/6">{toggles.map((t) => switchRow("notifications", t))}</div>
      </fieldset>

      <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center justify-end gap-3 border-t border-[#0F2A24]/8 bg-[#F4F6F3]/95 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-xl sm:border sm:bg-white/95">
        <p className="mr-auto text-xs text-[#0F2A24]/55">{dirty ? "You have unsaved changes." : "All changes are saved."}</p>
        <AdminButton
          variant="secondary"
          disabled={!dirty || saving}
          onClick={() => {
            setValues(data.settings);
            setErrors({});
            setDirty(false);
          }}
        >
          Discard changes
        </AdminButton>
        <AdminButton type="submit" disabled={saving} aria-busy={saving}>
          {saving ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <Save aria-hidden="true" className="h-4 w-4" />}
          {saving ? "Saving" : "Save settings"}
        </AdminButton>
      </div>
    </form>
  );
}
