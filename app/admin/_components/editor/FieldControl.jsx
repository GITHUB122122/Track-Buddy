"use client";

import ImageManager from "@/app/admin/_components/editor/ImageManager";
import RichTextEditor from "@/app/admin/_components/editor/RichTextEditor";
import { inputClass } from "@/app/admin/_components/editor/editorUtils";

/** The input for one field type, without label or messages (see EditorField). */
export default function FieldControl({ id, field, value, onChange, invalid = false, describedBy, labelledBy, ariaLabel, compact = false }) {
  const common = {
    id,
    "aria-invalid": invalid || undefined,
    "aria-describedby": describedBy,
    "aria-label": ariaLabel,
  };

  switch (field.type) {
    case "textarea":
      return (
        <textarea
          {...common}
          rows={field.rows ?? 3}
          value={value ?? ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      );
    case "select":
      return (
        <select {...common} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={`${inputClass} h-10`}>
          <option value="">{field.emptyLabel ?? `Select ${field.label.toLowerCase()}`}</option>
          {field.options.map((option) => {
            const { value: v, label } = typeof option === "object" ? option : { value: option, label: option };
            return (
              <option key={v} value={v}>
                {label}
              </option>
            );
          })}
        </select>
      );
    case "switch":
      return (
        <label className="flex h-10 cursor-pointer items-center gap-2.5 text-sm text-[#0F2A24]">
          <input
            {...common}
            type="checkbox"
            checked={value === true}
            onChange={(e) => onChange(e.target.checked)}
            className="h-4 w-4 cursor-pointer accent-[#2F7A55]"
          />
          {field.switchLabel ?? field.label}
        </label>
      );
    case "checklist": {
      const checked = Array.isArray(value) ? value : [];
      const toggle = (v) => onChange(checked.includes(v) ? checked.filter((c) => c !== v) : [...checked, v]);
      return (
        <div role="group" id={id} aria-describedby={describedBy} aria-labelledby={labelledBy} className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
          {field.options.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-2 text-sm text-[#0F2A24]">
              <input
                type="checkbox"
                checked={checked.includes(option.value)}
                onChange={() => toggle(option.value)}
                className="h-4 w-4 cursor-pointer accent-[#2F7A55]"
              />
              {option.label}
            </label>
          ))}
        </div>
      );
    }
    case "image":
    case "gallery":
      return (
        <ImageManager
          id={id}
          value={value}
          onChange={onChange}
          multiple={field.type === "gallery"}
          compact={compact}
          large={field.size === "lg"}
          invalid={invalid}
          describedBy={describedBy}
        />
      );
    case "richtext":
      return (
        <RichTextEditor id={id} value={value} onChange={onChange} labelledBy={labelledBy} describedBy={describedBy} invalid={invalid} toolbar={field.toolbar} />
      );
    default:
      // `suggestions`: free text with a list of known values (e.g. trek regions); any value is allowed.
      return (
        <>
          <input
            {...common}
            type={field.type === "number" || field.type === "date" ? field.type : "text"}
            inputMode={field.type === "number" ? "numeric" : undefined}
            min={field.type === "number" ? 0 : undefined}
            value={value ?? ""}
            placeholder={field.placeholder}
            list={field.suggestions?.length ? `${id}-suggestions` : undefined}
            autoComplete={field.suggestions?.length ? "off" : undefined}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputClass} h-10`}
          />
          {field.suggestions?.length > 0 && (
            <datalist id={`${id}-suggestions`}>
              {field.suggestions.map((option) => (
                <option key={option} value={option} />
              ))}
            </datalist>
          )}
        </>
      );
  }
}
