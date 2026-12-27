import { htmlResponse } from "@/lib/public-html";

// Netlify can also rewrite /start-a-professional-organizing-business to the static file. This handler
// serves the same document when the request reaches Next.js.
export const dynamic = "force-static";

export function GET() {
  return htmlResponse("start-a-professional-organizing-business.html");
}
