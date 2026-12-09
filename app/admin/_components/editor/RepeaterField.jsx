"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import FieldControl from "@/app/admin/_components/editor/FieldControl";
import { emptyItem, iconButtonClass } from "@/app/admin/_components/editor/editorUtils";

/**
 * Repeatable group of fields (itinerary days, FAQs, highlights...).
 * field: { name, label, itemLabel, addLabel, numbered?, fields: [subfields] }; value is an array of items.
 * Single text subfields render as a compact one-line list.
 */
export default function RepeaterField({ id, field, value = [], onChange }) {
  const listRef = useRef(null);
  const focusNew = useRef(false);
  const compact = field.fields.length === 1 && field.fields[0].type === "text";
  const itemLabel = field.itemLabel ?? "Item";

  // Move focus into a newly added item.
  useEffect(() => {
    if (!focusNew.current) return;
    focusNew.current = false;
    listRef.current?.lastElementChild?.querySelector("input, textarea, select")?.focus();
  }, [value.length]);

  const add = () => {
    focusNew.current = true;
    onChange([...value, emptyItem(field.fields)]);
  };
  const update = (index, name, v) => onChange(value.map((item, i) => (i === index ? { ...item, [name]: v } : item)));
  const remove = (index) => onChange(value.filter((_, i) => i !== index));
  const move = (from, to) => {
    const next = [...value];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };

  const controls = (i, name) => (
    <div className="flex shrink-0 items-center">
      <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move ${name} up`} className={iconButtonClass}>
        <ArrowUp aria-hidden="true" className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => move(i, i + 1)} disabled={i === value.length - 1} aria-label={`Move ${name} down`} className={iconButtonClass}>
        <ArrowDown aria-hidden="true" className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => remove(i)} aria-label={`Remove ${name}`} className={`${iconButtonClass} hover:bg-[#B42318]/8 hover:text-[#B42318]`}>
        <Trash2 aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );

  return (
    <div id={id}>
      {value.length === 0 ? (
        <p className="rounded-xl border border-dashed border-[#0F2A24]/15 px-4 py-5 text-center text-sm text-[#0F2A24]/50">
          No {field.label.toLowerCase()} added yet.
        </p>
      ) : (
        <ol ref={listRef} className={compact ? "space-y-2" : "space-y-3"}>
          {value.map((item, i) => {
            const name = `${itemLabel.toLowerCase()} ${i + 1}`;
            const heading = `${itemLabel} ${i + 1}`;
            if (compact) {
              const sub = field.fields[0];
              return (
                <li key={item._id} className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-6 shrink-0 text-right text-xs font-semibold text-[#0F2A24]/40">
                    {i + 1}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <FieldControl
                      id={`${id}-${item._id}-${sub.name}`}
                      field={{ ...sub, placeholder: sub.placeholder ?? `${itemLabel} ${i + 1}` }}
                      value={item[sub.name]}
                      onChange={(v) => update(i, sub.name, v)}
                      ariaLabel={heading}
                    />
                  </div>
                  {controls(i, name)}
                </li>
              );
            }
            return (
              <li key={item._id} className="rounded-xl border border-[#0F2A24]/10 bg-[#F7F9F6]/60">
                <div className="flex items-center justify-between gap-2 border-b border-[#0F2A24]/8 py-1.5 pr-1.5 pl-4">
                  <h4 className="text-sm font-semibold text-[#0F2A24]">
                    {field.numbered ? <span className="text-[#2F7A55]">{heading}</span> : heading}
                  </h4>
                  {controls(i, name)}
                </div>
                <div className="grid gap-4 p-4 sm:grid-cols-2">
                  {field.fields.map((sub) => {
                    const subId = `${id}-${item._id}-${sub.name}`;
                    return (
                      <div key={sub.name} className={sub.half ? "" : "sm:col-span-2"}>
                        <label htmlFor={subId} className="mb-1.5 block text-xs font-medium text-[#0F2A24]/70">
                          {sub.label}
                        </label>
                        <FieldControl id={subId} field={sub} value={item[sub.name]} onChange={(v) => update(i, sub.name, v)} compact />
                      </div>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      )}
      <button
        type="button"
        onClick={add}
        className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg border border-[#2F7A55]/30 bg-white px-3.5 text-sm font-semibold text-[#2F7A55] transition-colors hover:border-[#2F7A55] hover:bg-[#2F7A55]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
        {field.addLabel ?? `Add ${itemLabel.toLowerCase()}`}
      </button>
    </div>
  );
}
