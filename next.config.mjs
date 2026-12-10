/** @type {import('next').NextConfig} */
const nextConfig = {
  // Test builds use their own folder so they never overwrite a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  async redirects() {
    return [
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/services/:path*', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
