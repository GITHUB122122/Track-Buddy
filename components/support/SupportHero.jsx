import Breadcrumb from "@/components/support/Breadcrumb";

/**
 * Compact dark forest green hero without photography, shared by the Discover More and policy pages.
 * content: { label?, heading, accent, description? }; breadcrumb: [{ label, href? }] (optional).
 */
export default function SupportHero({ content, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-[#0F2A24]">
      {/* Contour-line texture, as on the homepage */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] text-white/[0.05]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
      >
        {[20, 35, 50, 65, 80, 95].map((r) => (
          <ellipse key={r} cx="100" cy="100" rx={r} ry={r * 0.8} strokeWidth="0.6" />
        ))}
      </svg>

      {/* Top padding clears the fixed global header */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-12 sm:px-8 lg:pt-32 lg:pb-14">
        {breadcrumb && <Breadcrumb items={breadcrumb} dark className="mb-6 animate-fade-up motion-reduce:animate-none" />}
        <div className="max-w-3xl animate-fade-up motion-reduce:animate-none">
          {content.label && (
            <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white uppercase">
              {content.label}
            </p>
          )}
          <h1 className="mt-4 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.5rem]">
            {content.heading} <em className="font-normal italic text-[#F2B441]">{content.accent}</em>
          </h1>
          {content.description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{content.description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
