// Outreach links carry ?biz= or ?site=. Those URLs stay out of search results.
// The clean /contractors URL is unchanged and remains indexable.
// onError bypass: a failure here must not take the page down.

export default async (request, context) => {
  if (request.method !== "GET" && request.method !== "HEAD") return;

  const url = new URL(request.url);
  const biz = (url.searchParams.get("biz") || "").trim();
  const site = (url.searchParams.get("site") || "").trim();
  if (!biz && !site) return;

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", "noindex");
  headers.delete("content-encoding");
  headers.delete("content-length");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};

export const config = {
  path: ["/contractors", "/contractors-v2.html"],
  onError: "bypass",
};
