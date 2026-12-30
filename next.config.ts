import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle the v8 HTML into the server output for the static route handlers.
  outputFileTracingIncludes: {
    "/": ["./public/home-v8.html"],
    "/thanks": ["./public/thanks.html"],
    "/cluetips": ["./public/cluetips.html"],
    "/free-resources": ["./public/free-resources.html"],
    "/free-guide": ["./public/free-guide.html"],
    "/free-investing-resources": ["./public/free-investing-resources.html"],
    "/free-dividend-income-calculator": ["./public/free-dividend-income-calculator.html"],
    "/start-a-business": ["./public/start-a-business.html"],
    "/start-a-main-street-services-business": ["./public/start-a-main-street-services-business.html"],
    "/start-a-cleaning-business": ["./public/start-a-cleaning-business.html"],
    "/start-a-food-truck-business": ["./public/start-a-food-truck-business.html"],
    "/start-a-coffee-shop-business": ["./public/start-a-coffee-shop-business.html"],
    "/start-a-clothing-business": ["./public/start-a-clothing-business.html"],
    "/start-a-daycare-business": ["./public/start-a-daycare-business.html"],
    "/start-a-hair-salon-business": ["./public/start-a-hair-salon-business.html"],
    "/start-a-trucking-business": ["./public/start-a-trucking-business.html"],
    "/start-a-construction-business": ["./public/start-a-construction-business.html"],
    "/start-a-landscaping-business": ["./public/start-a-landscaping-business.html"],
    "/start-a-pet-sitting-business": ["./public/start-a-pet-sitting-business.html"],
    "/start-a-car-detailing-business": ["./public/start-a-car-detailing-business.html"],
    "/start-a-house-painting-business": ["./public/start-a-house-painting-business.html"],
    "/start-a-notary-business": ["./public/start-a-notary-business.html"],
    "/start-a-tutoring-business": ["./public/start-a-tutoring-business.html"],
    "/start-a-photography-business": ["./public/start-a-photography-business.html"],
    "/start-a-professional-organizing-business": ["./public/start-a-professional-organizing-business.html"],
    "/start-a-gift-basket-business": ["./public/start-a-gift-basket-business.html"],
    "/start-an-ai-publishing-business": ["./public/start-an-ai-publishing-business.html"],
  },
};

export default nextConfig;
