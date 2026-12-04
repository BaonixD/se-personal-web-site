/** Static edition of the original portfolio, preserving its components. */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  distDir: '.next',
  images: { unoptimized: true },
  devIndicators: false,
};
export default nextConfig;
