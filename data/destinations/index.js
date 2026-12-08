// Registry of destination pages.
// To add a destination: create data/destinations/<slug>.js (copy uttarakhand.js as a starting
// point), import it below and add it to the `destinations` array. Its page is then generated at
// /destinations/<slug> on the next build.

import uttarakhand from "@/data/destinations/uttarakhand";

const destinations = [uttarakhand];

const registry = new Map();
for (const destination of destinations) {
  if (!destination?.slug) throw new Error("Every destination config needs a slug.");
  if (registry.has(destination.slug)) throw new Error(`Duplicate destination slug "${destination.slug}".`);
  registry.set(destination.slug, destination);
}

/** The destination config for a slug, or null when none is registered. */
export function getDestination(slug) {
  return registry.get(slug) ?? null;
}

/** Every registered destination slug, used by generateStaticParams. */
export function getDestinationSlugs() {
  return [...registry.keys()];
}

/** Every registered destination config. */
export function getAllDestinations() {
  return [...registry.values()];
}
