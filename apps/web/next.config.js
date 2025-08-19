/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Static export for GitHub Pages
  trailingSlash: true, // Required for GitHub Pages
  images: {
    unoptimized: true // Required for static export
  },
  // Remove basePath and assetPrefix for now - we'll add them when we know the repo name
}

module.exports = nextConfig
