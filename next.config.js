/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    // Enable Emotion's SWC transform (source maps, label, ssr extraction)
    emotion: true,
  },
  images: {
    // Allow hotlinking the live DatoCMS CDN, same source as production
    remotePatterns: [
      { protocol: "https", hostname: "www.datocms-assets.com" },
    ],
  },
};

module.exports = nextConfig;
