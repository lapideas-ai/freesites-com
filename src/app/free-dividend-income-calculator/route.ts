import { htmlResponse } from "@/lib/public-html";

// Netlify can also rewrite /free-dividend-income-calculator to the static file. This handler
// serves the same document when the request reaches Next.js.
export const dynamic = "force-static";

export function GET() {
  return htmlResponse("free-dividend-income-calculator.html");
}
