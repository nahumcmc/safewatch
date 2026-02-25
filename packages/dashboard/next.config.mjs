/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@safewatch/shared'],
  experimental: {
    serverComponentsExternalPackages: ['maplibre-gl'],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    NEXT_PUBLIC_WS_URL: process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001',
    NEXT_PUBLIC_MAPLIBRE_STYLE: process.env.NEXT_PUBLIC_MAPLIBRE_STYLE || 'https://demotiles.maplibre.org/style.json',
  },
};

export default nextConfig;
