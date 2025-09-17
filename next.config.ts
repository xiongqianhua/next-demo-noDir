import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['antd', '@ant-design/icons', '@ant-design/pro-components'],
  output: 'export', 
  async rewrites() {
    return process.env.NODE_ENV === 'development' 
      ? [{ source: '/api/:path*', destination: 'http://0.0.0.0:8000/api/:path*' }] 
      : [];
  },
};

export default nextConfig;
