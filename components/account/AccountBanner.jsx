/**
 * Compact forest green page top for the customer account pages. It sits behind the fixed site
 * header, so the header's white links stay readable, and carries the heading with a golden accent.
 */
export default function AccountBanner({ eyebrow, title, accent, children }) {
  return (
    <section className="bg-[#0F2A24] text-white">
      <div className="mx-auto max-w-5xl px-5 pt-32 pb-12 sm:px-8 lg:pt-36">
        {eyebrow && <p className="text-sm font-semibold tracking-wide text-[#F2B441]">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
          {title} {accent && <em className="font-normal italic text-[#F2B441]">{accent}</em>}
        </h1>
        {children}
      </div>
    </section>
  );
}

/** White card used for each account section. */
export function AccountCard({ id, title, description, children, action }) {
  return (
    <section aria-labelledby={id} className="rounded-[22px] border border-[#0F2A24]/8 bg-white p-6 shadow-[0_20px_50px_-35px_rgba(15,42,36,0.45)] sm:p-8">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={id} className="font-display text-xl font-bold text-[#0F2A24] sm:text-2xl">
            {title}
          </h2>
          {description && <p className="mt-1 text-sm text-[#0F2A24]/60">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/** Inline success or error message under a form. */
export function FormMessage({ tone = "success", children }) {
  if (!children) return null;
  return tone === "error" ? (
    <p role="alert" className="rounded-xl border border-[#B42318]/25 bg-[#B42318]/5 px-4 py-3 text-sm text-[#B42318]">
      {children}
    </p>
  ) : (
    <p role="status" className="rounded-xl border border-[#2F7A55]/25 bg-[#2F7A55]/8 px-4 py-3 text-sm text-[#2F7A55]">
      {children}
    </p>
  );
}

/** Reads a one-time token from the link's #fragment and removes it from the address bar at once. */
export function takeTokenFromUrl() {
  const token = new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "";
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname);
  return token;
}
