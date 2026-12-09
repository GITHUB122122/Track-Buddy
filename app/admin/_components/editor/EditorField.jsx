"use client";

import FieldControl from "@/app/admin/_components/editor/FieldControl";
import RepeaterField from "@/app/admin/_components/editor/RepeaterField";
import SlugField from "@/app/admin/_components/editor/SlugField";

/** A labelled editor field with help text and validation message. Dispatches on field.type. */
export default function EditorField({ field, value, onChange, error, slugState }) {
  const id = `field-${field.name}`;
  const helpId = field.help ? `${id}-help` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helpId, errorId].filter(Boolean).join(" ") || undefined;
  const labelId = `${id}-label`;
  // Repeaters and the rich text box are not form inputs, so they are named by a heading or aria-labelledby.
  const isGroup = field.type === "repeater";

  const label = (
    <span className="text-sm font-semibold text-[#0F2A24]">
      {field.label}
      {field.required && (
        <span className="ml-0.5 text-[#B42318]" aria-hidden="true">
          *
        </span>
      )}
      {field.required && <span className="sr-only"> (required to publish)</span>}
    </span>
  );

  let control;
  if (field.type === "repeater") control = <RepeaterField id={id} field={field} value={value} onChange={onChange} />;
  else if (field.type === "slug") control = <SlugField id={id} field={field} value={value} onChange={onChange} invalid={!!error} describedBy={describedBy} {...slugState} />;
  else control = <FieldControl id={id} field={field} value={value} onChange={onChange} invalid={!!error} describedBy={describedBy} labelledBy={labelId} />;

  return (
    <div id={`${id}-wrap`} className={`scroll-mt-44 ${field.half ? "" : "sm:col-span-2"}`}>
      {isGroup ? (
        <h3 id={labelId} className="mb-2">
          {label}
        </h3>
      ) : (
        <label id={labelId} htmlFor={field.type === "richtext" ? undefined : id} className="mb-1.5 block">
          {label}
        </label>
      )}
      {field.help && (
        <p id={helpId} className="-mt-0.5 mb-2 text-xs text-[#0F2A24]/55">
          {field.help}
        </p>
      )}
      {control}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}
