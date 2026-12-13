import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production builds that reuse webpack's on-disk cache crash after a source edit
  // ("Cannot read properties of null (reading 'hash')"), so build without it.
  webpack: (config, { dev }) => {
    if (!dev) config.cache = false;
    return config;
  },
};

export default nextConfig;
