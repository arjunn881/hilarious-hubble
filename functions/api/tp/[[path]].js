/**
 * Cloudflare Pages Function — First-Party Travelpayouts Reverse Proxy
 *
 * Serves Travelpayouts widget & script endpoints from BringOnPlane's own origin
 * (`/api/tp/...`) so browser adblockers treat them as first-party scripts:
 *   - `/api/tp/gg/*`  -> `https://tpo.gg/*`
 *   - `/api/tp/*`     -> `https://tpwdg.com/*`
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  // Strip '/api/tp' to get the target path and query parameters
  const rawPath = url.pathname.replace(/^\/api\/tp/, "") || "/";

  let targetBase = "https://tpwdg.com";
  let targetPath = rawPath;

  if (rawPath === "/gg" || rawPath.startsWith("/gg/")) {
    targetBase = "https://tpo.gg";
    targetPath = rawPath.slice(3) || "/";
  }

  const targetUrl = `${targetBase}${targetPath}${url.search}`;

  const forwardHeaders = {
    "User-Agent": context.request.headers.get("User-Agent") || "",
    "Accept": context.request.headers.get("Accept") || "*/*",
  };

  const acceptLang = context.request.headers.get("Accept-Language");
  if (acceptLang) forwardHeaders["Accept-Language"] = acceptLang;

  // Forward client IP so Travelpayouts geo-IP auto-detects nearest origin airport
  const clientIp = context.request.headers.get("CF-Connecting-IP");
  if (clientIp) forwardHeaders["X-Forwarded-For"] = clientIp;

  const init = {
    method: context.request.method,
    headers: forwardHeaders,
  };
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    init.body = context.request.body;
  }

  const response = await fetch(targetUrl, init);

  // Return the script with clean caching headers
  const newResponse = new Response(response.body, response);
  newResponse.headers.set("Cache-Control", response.ok ? "public, max-age=3600" : "no-store");
  newResponse.headers.delete("Set-Cookie");
  return newResponse;
}
