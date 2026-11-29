import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
    // Keep Vercel Image Optimization usage low (free tier: 5k transformations,
    // 100k cache writes). Each (image, width, quality, format) combination is a
    // separate transformation, and every cache expiry triggers a new write.
    // No optimized image renders wider than ~1080px (lightbox/hero are unoptimized).
    deviceSizes: [640, 1080],
    imageSizes: [384],
    qualities: [75],
    formats: ["image/webp"],
    minimumCacheTTL: 86400, // 1 day
  },
};

export default nextConfig;
