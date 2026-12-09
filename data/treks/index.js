// Registry of regional trekking pages.
// To add a region: create data/treks/<slug>.js (copy uttarakhand.js as a starting point), import it
// below and add it to the `regions` array. Its page is then generated at /treks/<slug> on the next
// build. A region's trek list is built from packages in a destination config with buildTreks().

import uttarakhand from "@/data/treks/uttarakhand";

const regions = [uttarakhand];

// Catches typos in category ids at build time instead of leaving a filter or card that never matches.
function validate(region) {
  const explorer = region.sections?.find((s) => s.type === "trek-explorer");
  if (!explorer) return;
  const known = new Set(explorer.categories.map((c) => c.id));

  for (const trek of region.treks) {
    for (const id of trek.categories) {
      if (!known.has(id)) throw new Error(`Trek "${trek.id}" uses unknown category "${id}" in region "${region.slug}".`);
    }
  }
  for (const section of region.sections.filter((s) => s.type === "trail-categories")) {
    for (const item of section.items) {
      if (!known.has(item.category)) throw new Error(`Trail card "${item.id}" uses unknown category "${item.category}".`);
      if (!region.treks.some((t) => t.categories.includes(item.category))) {
        throw new Error(`Trail card "${item.id}" points at category "${item.category}", which has no treks in "${region.slug}".`);
      }
    }
  }
}

const registry = new Map();
for (const region of regions) {
  if (!region?.slug) throw new Error("Every trekking region config needs a slug.");
  if (registry.has(region.slug)) throw new Error(`Duplicate trekking region slug "${region.slug}".`);
  validate(region);
  registry.set(region.slug, region);
}

/** The trekking region config for a slug, or null when none is registered. */
export function getTrekRegion(slug) {
  return registry.get(slug) ?? null;
}

/** Every registered region slug, used by generateStaticParams. */
export function getTrekRegionSlugs() {
  return [...registry.keys()];
}

/** Every registered trekking region config. */
export function getAllTrekRegions() {
  return [...registry.values()];
}
