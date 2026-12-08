// Shared builders for destination data files. Keeps every destination's package and slide
// objects in the same shape, whatever the destination.

/**
 * Builds a package card entry.
 * `photo` is { src, alt }. Rating and review count stay null until verified data exists,
 * which keeps them hidden on the card.
 */
export const createPackage = ({ id, title, days, nights, price, originalPrice, photo, category, rating = null, reviewCount = null, isPlaceholder = true }) => ({
  id,
  title,
  days,
  nights,
  price,
  originalPrice,
  image: photo.src,
  imageAlt: photo.alt,
  category,
  rating,
  reviewCount,
  isPlaceholder,
});

/** Builds a hero slide entry. `photo` is { src, alt }; `accent` is an optional phrase within `heading`. */
export const createSlide = ({ id, heading, accent, description, price, originalPrice, cta, photo, isPlaceholder = true }) => ({
  id,
  heading,
  ...(accent ? { accent } : {}), // optional phrase within `heading` shown in italic yellow
  description,
  price,
  originalPrice,
  cta,
  image: photo.src,
  imageAlt: photo.alt,
  isPlaceholder,
});
