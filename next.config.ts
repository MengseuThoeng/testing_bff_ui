import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // ✅ This enables system TLS certificates for Turbopack
    turbopackUseSystemTlsCerts: true,
  },
};

export default nextConfig;
