import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
        images: {
          loader: "custom",
          loaderFile: "./lib/imageLoader.ts",
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
          imageSizes: [44, 96, 128, 256, 384, 512],
          minimumCacheTTL: 60 * 60 * 24 * 30,
        },
      }),
  reactStrictMode: true,
};

export default nextConfig;
