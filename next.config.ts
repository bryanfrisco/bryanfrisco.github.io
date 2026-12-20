import type { NextConfig } from 'next';

// Static export for GitHub Pages. The contact form talks to a separate
// Cloudflare Worker (see worker/), so the site itself needs no server.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
