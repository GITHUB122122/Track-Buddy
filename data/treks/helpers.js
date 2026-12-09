// Read-only adapter between the destination data and the trekking pages.
//
// Prices, durations, discounts and the isPlaceholder flag are NEVER copied into data/treks/.
// They are looked up from the existing destination config at build time, so there is a single
// copy of that data. Trekking pages only add metadata: categories, a short description and,
// where the destination photo is a poor match, a replacement photo.

/** Map of package id to package object, from every packages array in a destination config. */
export function collectPackages(destination) {
  const byId = new Map();
  for (const section of [...(destination.sections ?? []), ...(destination.inactiveSections ?? [])]) {
    for (const pkg of section.packages ?? []) byId.set(pkg.id, pkg);
  }
  return byId;
}

/**
 * Builds the ordered trek list for a region.
 * `trekMeta` is [{ id, categories, description, photo? }] in display order, where `id` is an
 * existing package id in the destination config. Fails the build if an id is missing so a
 * renamed package cannot silently drop a trek.
 */
export function buildTreks(destination, trekMeta) {
  const packages = collectPackages(destination);

  return trekMeta.map((meta) => {
    const pkg = packages.get(meta.id);
    if (!pkg) throw new Error(`Trek "${meta.id}" is not a package in the "${destination.slug}" destination config.`);
    if (!meta.categories?.length) throw new Error(`Trek "${meta.id}" needs at least one category.`);

    return {
      id: pkg.id,
      slug: pkg.id, // stable slug, ready for a future /treks/<region>/<slug> detail route
      title: pkg.title,
      days: pkg.days,
      nights: pkg.nights,
      price: pkg.price,
      originalPrice: pkg.originalPrice,
      image: meta.photo?.src ?? pkg.image,
      imageAlt: meta.photo?.alt ?? pkg.imageAlt,
      rating: pkg.rating,
      reviewCount: pkg.reviewCount,
      isPlaceholder: pkg.isPlaceholder,
      description: meta.description ?? null,
      categories: meta.categories,
      detailHref: null, // set to a path once trek detail pages exist; the card then shows View Details
    };
  });
}
