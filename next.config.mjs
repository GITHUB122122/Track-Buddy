/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // AVIF first (smaller files at the same visual quality), WebP for browsers without AVIF.
    formats: ["image/avif", "image/webp"],
    // Optimized copies are kept as long as the source allows (a year for Unsplash photos), but at least
    // this long. Uploaded images (/api/media/...) allow 5 minutes, so a replaced upload is resized again
    // within minutes, as before. The default minimum (4 hours) would keep a replaced upload stale.
    minimumCacheTTL: 300,
  },
};

export default nextConfig;
