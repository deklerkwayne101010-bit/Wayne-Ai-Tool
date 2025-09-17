import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure for Netlify deployment with serverless functions
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for Netlify deployment
  },
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Expose PUBLIC_ prefixed environment variables to the browser
  env: {
    PUBLIC_SUPABASE_URL: process.env.PUBLIC_SUPABASE_URL,
    PUBLIC_SUPABASE_ANON_KEY: process.env.PUBLIC_SUPABASE_ANON_KEY,
  },
  // Netlify-specific configuration
  assetPrefix: process.env.NODE_ENV === 'production' ? undefined : undefined,
  // Ensure proper handling of API routes
  rewrites: async () => {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ]
  },
  // Configure turbopack root to avoid warnings
  turbopack: {
    root: './',
  },
};

export default nextConfig;
