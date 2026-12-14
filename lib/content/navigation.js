// Fills the dynamic entries of the header menu (data/site.js navLinks): Treks from getTrekNav() and
// Destinations from getDestinationNav(). Shared by the desktop header and the mobile drawer.

export const FEATURE_FALLBACK_IMAGE = "/images/shared/fallback.svg";

/**
 * Replaces each `dynamic` entry with its menu data. Empty columns are removed; an entry with nothing
 * published (or whose data could not be loaded) is left out entirely, so the menu never shows dead links.
 * menus: { treks, destinations } as returned by getTrekNav() and getDestinationNav().
 */
export function withMenus(navLinks, menus = {}) {
  return navLinks.flatMap((item) => {
    if (!item.dynamic) return [item];
    const menu = menus?.[item.dynamic];
    const columns = (menu?.columns ?? []).filter((col) => col.links?.length);
    if (!columns.length) return [];
    const feature = menu.feature ? { ...menu.feature, image: menu.feature.image || FEATURE_FALLBACK_IMAGE } : undefined;
    return [{ label: item.label, columns, ...(feature ? { feature } : {}) }];
  });
}

/** Destinations only (kept for existing callers); other dynamic entries are left out. */
export const withDestinations = (navLinks, destinationNav) => withMenus(navLinks, { destinations: destinationNav });

/** Menu data from the published destinations (see getDestinationNav in lib/content/public.js). */
export function buildDestinationNav(destinations = []) {
  const published = destinations.filter((d) => d.name?.trim() && d.slug);
  const link = (d) => ({ label: d.name.trim(), href: `/destinations/${d.slug}` });
  const byName = (a, b) => a.name.localeCompare(b.name);
  // Records saved before the category existed are listed under India, where the static menu had them.
  const inCategory = (category) => published.filter((d) => (d.navCategory || "India") === category).sort(byName).map(link);
  const featured = published
    .filter((d) => d.navFeatured === true)
    .sort((a, b) => String(b.updatedAt ?? "").localeCompare(String(a.updatedAt ?? "")))[0];
  const tagline = (d) => (d.navTagline?.trim() || d.summary?.trim() || "").replace(/\s+/g, " ").slice(0, 90);
  return {
    columns: [
      { title: "India", links: inCategory("India") },
      { title: "Beyond Borders", links: inCategory("Beyond Borders") },
    ],
    feature: featured
      ? { title: featured.name.trim(), text: tagline(featured), href: `/destinations/${featured.slug}`, image: featured.heroImage?.url || featured.gallery?.[0]?.url || null }
      : null,
  };
}
