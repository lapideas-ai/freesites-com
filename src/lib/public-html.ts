import { readFileSync } from "node:fs";
import { join } from "node:path";

// Reads a file from public/ at build time (these routes are force-static).
// The same bytes are what Netlify serves for /home-v8.html and /thanks.html.
export function readPublicHtml(filename: string) {
  return readFileSync(join(process.cwd(), "public", filename), "utf8");
}

export function htmlResponse(filename: string) {
  return new Response(readPublicHtml(filename), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
