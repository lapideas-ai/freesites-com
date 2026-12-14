import { htmlResponse } from "@/lib/public-html";

// /thanks.html is the static file the form posts to. /thanks serves the
// same document for people who open the short URL.
export const dynamic = "force-static";

export function GET() {
  return htmlResponse("thanks.html");
}
