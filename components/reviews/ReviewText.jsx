"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Review text clamped to a few lines. A Read More toggle appears only when the text is actually
 * cut off, so short reviews show in full with no button.
 */
export default function ReviewText({ text }) {
  const ref = useRef(null);
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const check = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <div className="flex-1">
      <p
        id={id}
        ref={ref}
        className={`text-base leading-relaxed text-[#0F2A24]/80 ${expanded ? "" : "line-clamp-4"}`}
      >
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 min-h-11 text-sm font-semibold text-[#2F7A55] underline-offset-4 transition-colors hover:text-[#0F2A24] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B441]"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
