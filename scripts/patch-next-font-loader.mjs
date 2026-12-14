/**
 * Next 16.3's webpack font loader crashes when Google Fonts returns an
 * extensionless /l/font?kit= URL (a real woff2). Turbopack fails on the same
 * response for a different reason, so production builds use webpack plus this
 * patch. Normal .woff2 URLs are unchanged. See vercel/next.js#99114.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CRASH_LINE =
  "const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];";
const PATCHED_LINE =
  'const extMatch = /\\.(woff2|woff|eot|ttf|otf)(?:$|[?#])/.exec(String(googleFontFileUrl).replace(/[\'"]/g, ""));\n            const ext = extMatch ? extMatch[1] : "woff2";';

function extensionFor(url) {
  const cleaned = String(url).replace(/['"]/g, "");
  const extMatch = /\.(woff2|woff|eot|ttf|otf)(?:$|[?#])/.exec(cleaned);
  return extMatch ? extMatch[1] : "woff2";
}

const cases = [
  ["https://fonts.gstatic.com/s/karla/v33/file.woff2", "woff2"],
  ["https://fonts.gstatic.com/s/karla/v33/file.woff", "woff"],
  ["https://fonts.gstatic.com/s/karla/v33/file.ttf", "ttf"],
  ['"https://fonts.gstatic.com/s/karla/v33/file.woff2"', "woff2"],
  ["https://fonts.gstatic.com/s/karla/v33/file.woff2?x=1", "woff2"],
  ["https://fonts.gstatic.com/l/font?kit=UcCO&skey=abc&v=v20", "woff2"],
];

for (const [url, expected] of cases) {
  const got = extensionFor(url);
  if (got !== expected) {
    console.error(`font extension check failed for ${url}: got ${got}, expected ${expected}`);
    process.exit(1);
  }
}

const file = join(
  process.cwd(),
  "node_modules/next/dist/compiled/@next/font/dist/google/loader.js",
);
const src = readFileSync(file, "utf8");

if (src.includes(PATCHED_LINE)) {
  console.log("next font loader already patched");
  process.exit(0);
}

if (!src.includes(CRASH_LINE)) {
  if (!src.includes("/.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1]")) {
    console.log("next font loader no longer has the crashing extension lookup; skipping patch");
    process.exit(0);
  }
  console.error("found the crashing font lookup, but not the expected line");
  process.exit(1);
}

writeFileSync(file, src.replace(CRASH_LINE, PATCHED_LINE));
console.log("patched next font loader for extensionless Google font URLs");
