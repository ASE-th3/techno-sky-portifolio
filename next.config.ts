import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Arabic and English have separate root layouts, so the 404 page must be global.
  experimental: { globalNotFound: true },
};

export default nextConfig;
