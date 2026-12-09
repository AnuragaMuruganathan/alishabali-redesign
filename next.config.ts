import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Photos are pre-sized WebP in public/img, so skip Vercel's Image Optimization quota.
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
