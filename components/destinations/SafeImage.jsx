"use client";

import { useState } from "react";
import Image from "next/image";

export const FALLBACK_IMAGE = "/images/shared/fallback.svg";

/**
 * next/image that swaps to a local scenic fallback if the photo fails to load. Images uploaded in
 * the admin (/api/media/...) are served as stored, so a replaced image shows immediately.
 */
export default function SafeImage({ src, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;
  const uploaded = typeof src === "string" && src.startsWith("/api/media/");

  return (
    <Image
      unoptimized={uploaded}
      {...props}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      onError={() => setFailedSrc(src)}
    />
  );
}
