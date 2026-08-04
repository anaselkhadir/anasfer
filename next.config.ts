import type { NextConfig } from "next";

const isPages = process.env.DEPLOY_TARGET === "pages";

const nextConfig: NextConfig = {
  ...(isPages
    ? {
        output: "export" as const,
        basePath: "/anasfer",
        assetPrefix: "/anasfer",
      }
    : {}),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
    // GitHub Pages has no image optimization server
    ...(isPages ? { unoptimized: true } : {}),
  },
};

export default nextConfig;
