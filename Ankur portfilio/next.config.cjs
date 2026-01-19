/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  experimental: {
    appDir: true
  },

  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [320, 640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 64, 96, 128, 256],
    minimumCacheTTL: 60
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === "production"
  },

  poweredByHeader: false,

  compress: true
};

module.exports = nextConfig;
