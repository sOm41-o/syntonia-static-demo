import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath:
    process.env.GITHUB_ACTIONS === "true"
      ? "/syntonia-static-demo"
      : "",
};

export default nextConfig;