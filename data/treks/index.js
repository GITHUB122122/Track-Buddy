// Built in trekking region content, used until a published Trek Regions record exists in the admin.
// Every region page, with or without built in content, is rendered by data/treks/template.js.

import uttarakhand from "@/data/treks/uttarakhand";

const registry = new Map([uttarakhand].map((region) => [region.slug, region]));

/** Built in content for a region slug, or null. */
export function getTrekRegion(slug) {
  return registry.get(slug) ?? null;
}
