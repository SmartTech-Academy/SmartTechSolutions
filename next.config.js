/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "blog.smarttech.ng",
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // No redirects() entries for the lowercased service URLs: Next.js's redirects()
  // source matching is case-insensitive, so a rule like
  // { source: "/services/2D-arts", destination: "/services/2d-arts" } ALSO matches
  // the already-lowercase request "/services/2d-arts" and redirects it to itself,
  // an infinite loop (this took the live pages down after the 1 Dec deploy).
  // middleware.js owns this redirect instead, with an explicit case-sensitive
  // `pathname !== pathname.toLowerCase()` check that can't match a lowercase path.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

module.exports = nextConfig
