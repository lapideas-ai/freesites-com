import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle the v8 HTML into the server output for the static route handlers.
  outputFileTracingIncludes: {
    "/": ["./public/home-v8.html"],
    "/thanks": ["./public/thanks.html"],
    "/cluetips": ["./public/cluetips.html"],
    "/free-resources": ["./public/free-resources.html"],
  },
};

export default nextConfig;
