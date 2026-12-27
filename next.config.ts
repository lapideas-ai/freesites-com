import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle the v8 HTML into the server output for the static route handlers.
  outputFileTracingIncludes: {
    "/": ["./public/home-v8.html"],
    "/thanks": ["./public/thanks.html"],
    "/cluetips": ["./public/cluetips.html"],
    "/free-resources": ["./public/free-resources.html"],
    "/free-investing-resources": ["./public/free-investing-resources.html"],
    "/free-dividend-income-calculator": ["./public/free-dividend-income-calculator.html"],
    "/start-a-business": ["./public/start-a-business.html"],
    "/start-a-main-street-services-business": ["./public/start-a-main-street-services-business.html"],
    "/start-a-cleaning-business": ["./public/start-a-cleaning-business.html"],
  },
};

export default nextConfig;
