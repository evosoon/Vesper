import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.google.com' },
      { protocol: 'https', hostname: '*.githubusercontent.com' },
      { protocol: 'https', hostname: 'lf-web-assets.juejin.cn' },
      { protocol: 'https', hostname: 'g.csdnimg.cn' },
      { protocol: 'https', hostname: 'static.zhihu.com' },
      { protocol: 'https', hostname: 'www.cnblogs.com' },
    ],
  },
  async rewrites() {
    const backendUrl = process.env.API_BACKEND_URL || 'http://localhost:8080';
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
