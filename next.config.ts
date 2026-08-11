import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1560, 1920, 2400],
    qualities: [70, 75, 78, 80, 85],
  },
};

export default nextConfig;
