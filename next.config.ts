import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  poweredByHeader: false,
  // Pin the workspace root so Turbopack doesn't walk up into sibling projects.
  turbopack: { root: __dirname },
}

export default nextConfig
