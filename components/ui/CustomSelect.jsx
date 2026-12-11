"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

/**
 * Themed dropdown replacing a native <select> (WAI-ARIA "select-only combobox" pattern).
 * Focus stays on the trigger; arrow keys, Home/End, Enter/Space, Escape and type-ahead work as in a
 * native select. Closes on outside click. The whole trigger area is clickable.
 *
 * props: label, value, options: [string], onChange(value), icon (component), name (adds a hidden input),
 *        className (wrapper), triggerClassName (trigger button)
 */
export default function CustomSelect({ label, value, options, onChange, icon: Icon, name, className = "", triggerClassName = "" }) {
  const uid = useId();
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.indexOf(value)));

  const labelId = `${uid}-label`;
  const valueId = `${uid}-value`;
  const listId = `${uid}-list`;
  const optionId = (i) => `${uid}-opt-${i}`;
  const selectedIndex = Math.max(0, options.indexOf(value));

  // Close on outside click or tap.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the highlighted option visible in long lists.
  useEffect(() => {
    if (open) listRef.current?.querySelector(`#${CSS.escape(optionId(active))}`)?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  const openList = (index = selectedIndex) => {
    setActive(index);
    setOpen(true);
  };

  const choose = (index) => {
    onChange(options[index]);
    setOpen(false);
  };

  const onKeyDown = (e) => {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        openList(e.key === "Home" ? 0 : last);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(i + 1, last));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (e.altKey) choose(active);
        else setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        // Type-ahead: jump to the next option starting with the typed character.
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const char = e.key.toLowerCase();
          const order = [...options.keys()].map((n) => (active + 1 + n) % options.length);
          const match = order.find((i) => options[i].toLowerCase().startsWith(char));
          if (match !== undefined) setActive(match);
        }
    }
  };

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`}>
      {name && <input type="hidden" name={name} value={value} />}

      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${labelId} ${valueId}`}
        aria-activedescendant={open ? optionId(active) : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`flex w-full cursor-pointer items-center gap-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F2B441] ${triggerClassName}`}
      >
        {Icon && (
          <span className="grid h-6 w-6 shrink-0 place-items-center text-[#2F7A55]">
            <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
          </span>
        )}
        <span className="flex min-w-0 flex-1 flex-col">
          <span id={labelId} className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F2A24]/65">
            {label}
          </span>
          <span id={valueId} className="mt-0.5 truncate text-[15px] font-medium text-[#0F2A24]">
            {value}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#0F2A24]/50 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        tabIndex={-1}
        className={`absolute top-full left-0 z-30 mt-2 max-h-72 w-full min-w-[15rem] origin-top overflow-y-auto rounded-[10px] border border-[#0F2A24]/10 bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(15,42,36,0.45)] transition-[opacity,translate,scale,visibility] duration-200 ease-out motion-reduce:transition-none ${
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0"
        }`}
      >
        {options.map((option, i) => {
          const selected = option === value;
          return (
            <li
              key={option}
              id={optionId(i)}
              role="option"
              aria-selected={selected}
              onMouseDown={(e) => e.preventDefault()}
              onMouseMove={() => active !== i && setActive(i)}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-md px-3.5 py-2.5 text-sm text-[#0F2A24] transition-colors ${
                i === active ? "bg-[#2F7A55]/10" : ""
              } ${selected ? "font-semibold" : "font-medium"}`}
            >
              {option}
              {selected && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#2F7A55]" strokeWidth={2.5} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
