/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.ITSC_BUILD_DIR || ".next",
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
