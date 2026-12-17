// Shared formatting helpers for destination pages. Destination agnostic.

import { hasPrice } from "@/data/site";

export { formatINR, hasPrice } from "@/data/site";

/** Whole percentage saved versus the original price; 0 when there is no saving or no confirmed price. */
export const getDiscount = (price, originalPrice) =>
  hasPrice(price) && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

/** "5 days 4 nights", with singular forms for 1. */
export const formatDuration = (days, nights) =>
  `${days} ${days === 1 ? "day" : "days"} ${nights} ${nights === 1 ? "night" : "nights"}`;

/**
 * Splits `text` around an accent phrase so the phrase can be styled separately.
 * Returns { before, accent, after }, or null when there is no accent or it isn't found.
 */
export const splitAccent = (text, accent) => {
  if (!text || !accent) return null;
  const index = text.lastIndexOf(accent);
  if (index === -1) return null;
  return { before: text.slice(0, index), accent, after: text.slice(index + accent.length) };
};
