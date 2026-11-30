import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Disable cacheComponents and partialPrefetching for static export
  // cacheComponents: true,
  // partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: 'export',
  images: {
    unoptimized: true,
  },
  // GitHub Pages requires trailing slash for proper routing
  trailingSlash: true,
};

export default nextConfig;
