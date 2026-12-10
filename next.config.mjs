/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/services/:path*', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
