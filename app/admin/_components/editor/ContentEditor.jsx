"use client";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import EditorActions from "@/app/admin/_components/editor/EditorActions";
import EditorField from "@/app/admin/_components/editor/EditorField";
import EditorSection from "@/app/admin/_components/editor/EditorSection";
import PreviewPanel from "@/app/admin/_components/editor/PreviewPanel";
import { isEmpty, slugify, validate } from "@/app/admin/_components/editor/editorUtils";
import { today } from "@/app/admin/_components/format";

/**
 * Full-page, schema driven content editor (schemas in _data/editorSchemas.js) used for adding and
 * editing treks, destinations and blogs. Section navigation, validation, Save Draft, Preview and
 * Publish. The editor stays mounted (hidden) while previewing, so text, images and scroll position
 * survive the round trip. Saving is delegated to async `onSave(values, status)`, which returns the
 * saved item, { fieldErrors } from the server, or null when it failed.
 */
export default function ContentEditor({ schema, title, backHref, backLabel, publishLabel, previewType, previewContext, singular, initial, savedStatus, onSave, draftable = true }) {
  const [values, setValues] = useState(initial);
  const [manualSlugs, setManualSlugs] = useState(() =>
    // Existing content keeps its slug until the admin chooses to regenerate it.
    Object.fromEntries(schema.sections.flatMap((s) => s.fields).filter((f) => f.type === "slug").map((f) => [f.name, !!initial[f.name]]))
  );
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [errorSummary, setErrorSummary] = useState(false);
  const [saving, setSaving] = useState(null); // null | "Draft" | "Published"
  const scrollY = useRef(0);
  const summaryRef = useRef(null);

  const allFields = schema.sections.flatMap((s) => s.fields);
  const slugFields = allFields.filter((f) => f.type === "slug");
  const name = values[schema.titleField]?.trim() || `Untitled ${singular}`;
  const status = dirty
    ? { tone: "dirty", label: "Unsaved changes" }
    : savedStatus
      ? { tone: savedStatus === "Published" ? "ready" : "draft", label: savedStatus === "Published" ? "Published" : "Draft saved" }
      : { tone: "new", label: "New, not saved" };

  // Warn before closing the tab with unsaved work.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  const setField = (field, value, options = {}) => {
    setValues((prev) => {
      const next = { ...prev, [field.name]: value };
      slugFields.forEach((slug) => {
        if (slug.source === field.name && !manualSlugs[slug.name]) next[slug.name] = slugify(value);
      });
      return next;
    });
    if (field.type === "slug") setManualSlugs((m) => ({ ...m, [field.name]: options.manual ?? m[field.name] }));
    setErrors((prev) => {
      if (!prev[field.name] && !slugFields.some((s) => s.source === field.name && prev[s.name])) return prev;
      const next = { ...prev };
      delete next[field.name];
      slugFields.forEach((s) => s.source === field.name && delete next[s.name]);
      return next;
    });
    setDirty(true);
  };

  const resetSlug = (slug) => {
    setManualSlugs((m) => ({ ...m, [slug.name]: false }));
    setValues((prev) => ({ ...prev, [slug.name]: slugify(prev[slug.source] ?? "") }));
    setErrors(({ [slug.name]: _removed, ...rest }) => rest);
    setDirty(true);
  };

  const focusField = (fieldName) => {
    const wrap = document.getElementById(`field-${fieldName}-wrap`);
    wrap?.scrollIntoView({ behavior: "smooth", block: "start" });
    wrap?.querySelector("input:not([type=file]), textarea, select, [contenteditable]")?.focus({ preventScroll: true });
  };

  const save = async (nextStatus) => {
    if (saving) return;
    const next = { ...values, status: nextStatus };
    if (nextStatus === "Published" && "publicationDate" in values && !values.publicationDate) next.publicationDate = today();
    setSaving(nextStatus);
    const result = await onSave(next, nextStatus);
    setSaving(null);
    if (result?.fieldErrors) {
      setErrors(result.fieldErrors);
      setErrorSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (!result) return; // failed: keep the changes and the "Unsaved changes" state
    // Keep editing the saved version (the server may have filled in or cleaned some values).
    setValues((current) => ({ ...current, ...Object.fromEntries(Object.keys(current).map((k) => [k, k in result ? result[k] : current[k]])) }));
    setDirty(false);
  };

  const saveDraft = () => {
    if (isEmpty({ type: "text" }, values[schema.titleField])) {
      setErrors({ [schema.titleField]: `Add a ${singular} ${schema.titleField === "title" ? "title" : "name"} before saving a draft.` });
      setErrorSummary(false);
      focusField(schema.titleField);
      return;
    }
    setErrors({});
    setErrorSummary(false);
    save("Draft");
  };

  const publish = () => {
    const found = validate(schema, values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setErrorSummary(true);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrorSummary(false);
    save("Published");
  };

  const openPreview = () => {
    scrollY.current = window.scrollY;
    setPreviewing(true);
    window.scrollTo(0, 0);
  };

  const closePreview = () => {
    setPreviewing(false);
    requestAnimationFrame(() => window.scrollTo(0, scrollY.current));
  };

  const confirmLeave = (e) => {
    if (dirty && !window.confirm("Leave this page? Your unsaved changes will be lost.")) e.preventDefault();
  };

  const errorList = Object.entries(errors);
  const sectionDone = (section) =>
    section.fields.filter((f) => f.required).every((f) => !isEmpty(f, values[f.name])) && section.fields.some((f) => !isEmpty(f, values[f.name]));

  return (
    <>
      {previewing && <PreviewPanel type={previewType} data={previewContext ? { ...values, previewContext } : values} title={name} onBack={closePreview} />}

      <div hidden={previewing}>
        <EditorActions
          title={title}
          backHref={backHref}
          backLabel={backLabel}
          status={status}
          onBack={confirmLeave}
          onSaveDraft={draftable ? saveDraft : null}
          onPreview={previewType ? openPreview : null}
          onPublish={publish}
          publishLabel={publishLabel}
          saving={saving}
        />

        <p className="mb-5 max-w-3xl text-sm text-[#0F2A24]/60">
          {schema.description} Fields marked <span className="font-semibold text-[#B42318]">*</span> are required to publish.
        </p>

        {errorSummary && errorList.length > 0 && (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-5 rounded-xl border border-[#B42318]/25 bg-[#B42318]/[0.04] p-4 outline-none">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#B42318]">
              <CircleAlert aria-hidden="true" className="h-4 w-4" />
              {errorList.length === 1 ? "1 field needs attention" : `${errorList.length} fields need attention`} before publishing
            </p>
            <ul className="mt-2 ml-6 list-disc space-y-0.5 text-sm text-[#0F2A24]/75">
              {errorList.map(([fieldName, message]) => (
                <li key={fieldName}>
                  <button type="button" onClick={() => focusField(fieldName)} className="text-left underline-offset-2 hover:text-[#B42318] hover:underline">
                    {message}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="min-w-0 space-y-5">
            {schema.sections.map((section, i) => (
              <EditorSection key={section.id} id={section.id} title={section.title} description={section.description} index={i}>
                {section.fields.map((field) => (
                  <EditorField
                    key={field.name}
                    field={field}
                    value={values[field.name]}
                    error={errors[field.name]}
                    onChange={(value, options) => setField(field, value, options)}
                    slugState={field.type === "slug" ? { manual: !!manualSlugs[field.name], onReset: () => resetSlug(field) } : undefined}
                  />
                ))}
              </EditorSection>
            ))}
          </div>

          <nav aria-label="Editor sections" className="hidden lg:block">
            <div className="sticky top-48 rounded-xl border border-[#0F2A24]/8 bg-white p-3">
              <p className="px-2 pb-2 text-xs font-semibold tracking-wide text-[#0F2A24]/45 uppercase">Sections</p>
              <ul className="space-y-0.5">
                {schema.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#section-${section.id}`}
                      className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-[#0F2A24]/70 transition-colors hover:bg-[#F7F9F6] hover:text-[#0F2A24]"
                    >
                      {section.title}
                      {sectionDone(section) && <CircleCheck aria-label="Complete" className="h-4 w-4 shrink-0 text-[#2F7A55]" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
