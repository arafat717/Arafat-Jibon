import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "**",
      },
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "vault.zenexcloud.com",
        port: "9000",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
