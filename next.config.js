/** @type {import('next').NextConfig} */
const nextConfig = {
  // حالت خروجی رو تغییر دادیم
  output: 'standalone',

  reactStrictMode: true,

  images: {
    unoptimized: true,
    domains: ['images.unsplash.com', 'via.placeholder.com'],
  },
};

module.exports = nextConfig;
