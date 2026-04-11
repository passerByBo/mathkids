/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@mathkids/core', '@mathkids/db', '@mathkids/ui'],
  experimental: {
    typedRoutes: false
  }
};

export default nextConfig;
