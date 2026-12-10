import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Renders the custom app-wide not-found page with a real 404 status code.
    globalNotFound: true,
  },
};

export default nextConfig;
