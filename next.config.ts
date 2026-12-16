import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  // CRITICAL: Next.js 16 uses `**` for multi-level subdomains (e.g. ais-dev-xxx.asia-northeast1.run.app)
  allowedDevOrigins: [
    '**.run.app',
    '**.google.com',
    '**.googleusercontent.com',
    'ais-dev-aqs3arjakziklnsh7qrmg6-911735599654.asia-northeast1.run.app',
    'ais-pre-aqs3arjakziklnsh7qrmg6-911735599654.asia-northeast1.run.app',
    'localhost',
    '127.0.0.1',
  ],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
