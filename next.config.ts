import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['fastify', '@fastify/cors'],
  allowedDevOrigins: ['*.run.app', 'localhost', '127.0.0.1'],
};

export default nextConfig;
