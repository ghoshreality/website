/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Unoptimized prevents server-side image proxy timeouts and 500 errors
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
