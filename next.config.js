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
    ],
  },
  async redirects() {
    // Service URLs used mixed case (/services/3D-modeling); standardized to
    // lowercase, these 301s keep any existing links/bookmarks/search results
    // working instead of 404ing.
    return [
      { source: "/services/2D-animations", destination: "/services/2d-animations", permanent: true },
      { source: "/services/2D-arts", destination: "/services/2d-arts", permanent: true },
      { source: "/services/3D-animations", destination: "/services/3d-animations", permanent: true },
      { source: "/services/3D-modeling", destination: "/services/3d-modeling", permanent: true },
    ];
  },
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
