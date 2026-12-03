import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  basePath: '/secret-santa',
  reactCompiler: true,
  experimental: {
    serverActions: {
      allowedOrigins: ['osif.digital', 'www.osif.digital'],
    },
  },
};

export default nextConfig;
