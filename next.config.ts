import type { NextConfig } from "next";

// Static export: the build writes plain HTML/CSS/JS to `out/`,
// which GitHub Pages (or Vercel) can serve with no server.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
