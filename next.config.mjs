// Sent with every response. The CSP limits framing, plugins, <base> and form targets; it does not restrict
// scripts, because Next.js inlines its own (a nonce would be needed). Uploaded images (/api/media) set a
// stricter policy themselves, which a header here would replace.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" }, // the admin preview frames its own site
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];
const contentSecurityPolicy = { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'" };

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    { source: "/((?!api/media/).*)", headers: [contentSecurityPolicy] },
  ],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    // WebP only: AVIF files are smaller but much slower to encode on a cold image cache.
    formats: ["image/webp"],
    // Optimized copies are kept as long as the source allows (a year for Unsplash photos), but at least
    // this long. Uploaded images (/api/media/...) allow 5 minutes, so a replaced upload is resized again
    // within minutes, as before. The default minimum (4 hours) would keep a replaced upload stale.
    minimumCacheTTL: 300,
  },
};

export default nextConfig;
