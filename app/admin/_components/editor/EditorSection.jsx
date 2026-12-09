/** A titled card grouping related editor fields. Half width fields pair up from the sm breakpoint. */
export default function EditorSection({ id, title, description, children, index }) {
  return (
    <section
      id={`section-${id}`}
      aria-labelledby={`section-${id}-title`}
      className="scroll-mt-44 animate-[admin-rise_0.4s_ease-out_both] rounded-xl border border-[#0F2A24]/8 bg-white shadow-[0_1px_2px_rgba(15,42,36,0.04)] motion-reduce:animate-none"
      style={{ animationDelay: `${Math.min(index ?? 0, 6) * 40}ms` }}
    >
      <header className="border-b border-[#0F2A24]/8 px-5 py-4 sm:px-6">
        <h2 id={`section-${id}-title`} className="font-display text-base font-bold text-[#0F2A24]">
          {title}
        </h2>
        {description && <p className="mt-0.5 text-sm text-[#0F2A24]/55">{description}</p>}
      </header>
      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">{children}</div>
    </section>
  );
}
