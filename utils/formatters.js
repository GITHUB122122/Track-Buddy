// Shared formatting helpers for destination pages. Destination agnostic.

export { formatINR } from "@/data/site";

/** Whole percentage saved versus the original price; 0 when there is no saving. */
export const getDiscount = (price, originalPrice) =>
  originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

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
