import { htmlResponse } from "@/lib/public-html";

// Full v8 document, not the root layout. Netlify also rewrites "/" to
// /home-v8.html (see netlify.toml); this handler is the same page when
// the request reaches Next.js, including local `next dev` / `next start`.
export const dynamic = "force-static";

export function GET() {
  return htmlResponse("home-v8.html");
}
