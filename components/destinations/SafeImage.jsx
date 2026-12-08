"use client";

import { useState } from "react";
import Image from "next/image";

export const FALLBACK_IMAGE = "/images/shared/fallback.svg";

/** next/image that swaps to a local scenic fallback if the photo fails to load. */
export default function SafeImage({ src, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;

  return (
    <Image
      {...props}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      onError={() => setFailedSrc(src)}
    />
  );
}
