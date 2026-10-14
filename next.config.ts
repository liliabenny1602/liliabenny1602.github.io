import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the site as plain web pages so GitHub Pages can host it.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
