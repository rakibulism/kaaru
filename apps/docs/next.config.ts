import path from "node:path"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  transpilePackages: ["@kaaru/tokens"],
  // Pin the root to the monorepo so Turbopack sees packages/* but not siblings.
  turbopack: { root: path.join(__dirname, "..", "..") },
}

export default nextConfig
