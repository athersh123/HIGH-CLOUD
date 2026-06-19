import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  images: {
    domains: [],
  },
  turbopack: {},
  // Use webpack on platforms where Turbopack native binaries aren't available
  webpack: (config) => {
    return config;
  },
};

export default nextConfig;
