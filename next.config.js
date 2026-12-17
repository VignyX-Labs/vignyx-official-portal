/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // One address for Google: send the bare domain to www.vignyx.com.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "vignyx.com" }],
        destination: "https://www.vignyx.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
