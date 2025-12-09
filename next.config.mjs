/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.czone.com.pk',
        pathname: '/Images/**',
      },
      {
        protocol: 'https',
        hostname: '**.czone.com.pk',
      },
      // Add more CDN domains as needed
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

export default nextConfig
