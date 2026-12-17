import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "http",
        hostname: "www.igniscareers.com",
      },
      {
        protocol: "https",
        hostname: "www.igniscareers.com",
      },
    ],
  },
};

export default nextConfig;
