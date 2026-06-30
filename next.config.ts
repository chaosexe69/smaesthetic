import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* ── Security: remove X-Powered-By header ── */
  poweredByHeader: false,

  /* ── Image optimisation (external sources used via CSS background-image) ── */
  images: {
    // If you later use next/image with external URLs, uncomment and add domains:
    // remotePatterns: [
    //   { protocol: "https", hostname: "images.unsplash.com" },
    // ],
  },

  /* ── Headers for security & SEO ── */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        source: "/og-image.svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
