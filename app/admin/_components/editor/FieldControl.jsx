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
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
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
      return (
        <input
          {...common}
          type={field.type === "number" || field.type === "date" ? field.type : "text"}
          inputMode={field.type === "number" ? "numeric" : undefined}
          min={field.type === "number" ? 0 : undefined}
          value={value ?? ""}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} h-10`}
        />
      );
  }
}
