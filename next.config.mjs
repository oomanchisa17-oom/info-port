/** @type {import('next').NextConfig} */
// On GitHub Pages the site lives under /info-port; locally it stays at /.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
