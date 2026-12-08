/** @type {import('next').NextConfig} */
// Static export: `next build` writes out/, which Cloudflare Pages serves.
// Redirects live in public/_redirects (next.config redirects don't apply
// to a static export).
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  images: {
    unoptimized: true
  },
  trailingSlash: false,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
}

module.exports = nextConfig 