import { htmlResponse } from "@/lib/public-html";

// Netlify rewrites /cluetips to /cluetips.html. This handler serves the same
// document when the request reaches Next.js, including local next start.
export const dynamic = "force-static";

export function GET() {
  return htmlResponse("cluetips.html");
}
