import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to `out/`, which is
// what GitHub Pages serves. There is no server, so no API routes or headers().
const nextConfig: NextConfig = {
  output: "export",
  // Emit /about/index.html (not /about.html) so GitHub Pages resolves every URL.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
