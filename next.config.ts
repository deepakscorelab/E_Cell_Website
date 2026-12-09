import type { NextConfig } from "next";
import path from "path"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true,
    path: '/e-cell/_next/image',
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  outputFileTracingRoot: path.join(__dirname),
 assetPrefix: process.env.NODE_ENV === 'production' ? '/e-cell/' : undefined,
  // The public address https://iitrpr.ac.in/e-cell/E-Summit should land on the 2027 site.
  // Only the exact home path is redirected; the old sub-pages keep working.
  async redirects() {
    const prefix = process.env.NODE_ENV === 'production' ? '/e-cell' : '';
    return [
      { source: '/E-Summit', destination: `${prefix}/E-Summit-27`, permanent: false },
    ];
  },
};

export default nextConfig;