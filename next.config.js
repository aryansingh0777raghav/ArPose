/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
  images: {
    domains: [
      'images.unsplash.com',
      'images.pexels.com',
      'assets.arpose.app'
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: true, // Guarantees instant loading in local & offline PWA
  },
};

module.exports = nextConfig;

