import { MapPinned, Star, Users } from "lucide-react";

// Outline Instagram glyph in the lucide style (lucide-react no longer ships brand icons).
function Instagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

const icons = { Instagram, MapPinned, Star, Users };

/**
 * Compact, static statistics strip. Not interactive: no links, buttons or count-up animation.
 * stats: [{ id, icon, value, pendingText, label, isPlaceholder }]
 * Unverified stats (isPlaceholder) never render a number; they show pendingText instead.
 *
 * The strip slides up behind the hero's search bar on small screens, where the bar extends below
 * the hero photo, so the dark band continues straight on from the hero at every width.
 */
export default function BrandStats({ stats }) {
  if (!stats?.length) return null;

  return (
    <section aria-label="Tripophile at a glance" className="relative -mt-48 bg-[#0F2A24] pt-48 text-white md:mt-0 md:pt-0">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 pt-10 pb-12 sm:px-8 md:grid-cols-4 md:gap-y-0 md:pt-8 md:pb-14 lg:pb-16">
        {stats.map((stat) => {
          const Icon = icons[stat.icon];
          return (
            <li
              key={stat.id}
              className="flex flex-col items-center px-2 text-center md:border-l md:border-white/10 md:first:border-l-0"
            >
              {Icon && <Icon aria-hidden="true" strokeWidth={1.8} className="h-6 w-6 text-[#F2B441]" />}
              <p className="mt-2.5 font-display text-[1.75rem] leading-none font-bold tracking-tight sm:text-3xl lg:text-[2rem]">
                {stat.isPlaceholder || !stat.value ? stat.pendingText : stat.value}
              </p>
              <p className="mt-2 text-sm text-white/60">{stat.label}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
