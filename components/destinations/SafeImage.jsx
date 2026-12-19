"use client";

import { useCallback, useState } from "react";
import Image from "next/image";

export const FALLBACK_IMAGE = "/images/shared/fallback.svg";

// Unsplash photos are resized by Unsplash's own image CDN (as its guidelines ask), not by this server:
// on a small host the Next optimizer took over 10 seconds per photo on a cold cache and failed on the
// largest ones. Never wider than the stored URL asks for (w), so resolution stays as before.
const isUnsplash = (src) => typeof src === "string" && src.startsWith("https://images.unsplash.com/");
function unsplashLoader({ src, width, quality }) {
  const url = new URL(src);
  const max = Number(url.searchParams.get("w")) || width;
  url.searchParams.set("w", String(Math.min(width, max)));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  return url.toString();
}

// Light tint shown in the image's own box until the photo arrives (removed once loaded, so logos
// with transparent backgrounds are unaffected).
const LOADING_TINT = { backgroundColor: "rgba(15, 42, 36, 0.08)" };

/**
 * next/image that swaps to a local scenic fallback if the photo fails to load, including a failure
 * that happens before the page becomes interactive.
 * - Images uploaded in the admin (/api/media/...) are resized and compressed like every other photo.
 *   The optimized copies follow the upload's 5 minute cache (next.config.mjs), so a replaced image shows
 *   within minutes, as before.
 * - `preload` (above the fold heroes) also asks the browser to fetch the image first.
 */
export default function SafeImage({ src, alt, preload, fetchPriority, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const failed = !src || failedSrc === src;
  // An image that already finished (or failed) before hydration fires no events React can see.
  const checkComplete = useCallback(
    (img) => {
      if (!img?.complete) return;
      if (img.naturalWidth === 0) setFailedSrc(src);
      else setLoadedSrc(src);
    },
    [src]
  );

  return (
    <Image
      {...props}
      ref={checkComplete}
      preload={preload}
      fetchPriority={fetchPriority ?? (preload ? "high" : undefined)}
      loader={!failed && isUnsplash(src) ? unsplashLoader : undefined}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      style={failed || loadedSrc === src ? undefined : LOADING_TINT}
      onLoad={() => setLoadedSrc(src)}
      onError={() => setFailedSrc(src)}
    />
  );
}
