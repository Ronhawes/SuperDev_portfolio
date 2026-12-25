/** @type {import('next').NextConfig} */
const nextConfig = {
  // A lockfile in a parent folder would otherwise be taken as the project root.
  outputFileTracingRoot: __dirname,
  // Hide the on-page Next.js badge during development.
  devIndicators: false,
}

module.exports = nextConfig
