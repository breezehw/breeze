import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Brand asset URLs that were public before the identity changed. Each still answers, with its current equivalent.
  async redirects() {
    return [
      { source: "/brand/lockup-a-hw-en-light.svg", destination: "/brand/lockup-hw-en-light.svg", permanent: false },
      { source: "/brand/lockup-a-hw-en-dark.svg", destination: "/brand/lockup-hw-en-dark.svg", permanent: false },
      { source: "/brand/mark-hw-light.svg", destination: "/brand/mark-ink.svg", permanent: false },
      { source: "/brand/mark-hw-dark.svg", destination: "/brand/mark-air.svg", permanent: false },
    ];
  },
};

export default nextConfig;
