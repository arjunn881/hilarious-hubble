/**
 * Cloudflare Pages Function — First-Party Travelpayouts Reverse Proxy
 *
 * Serves Travelpayouts widget & sub-resource endpoints from BringOnPlane's own
 * origin (`/api/tp/...`) and rewrites secondary JS/CSS/JSON host references
 * (`tpwdg.com`, `tpo.gg`, `tpemb.com`, `suggest.apistp.com`, `img.wway.io`,
 * `brand.travelpayouts.com`) so adblockers treat the entire widget pipeline as
 * first-party requests:
 *   - `/api/tp/gg/*`      -> `https://tpo.gg/*`
 *   - `/api/tp/emb/*`     -> `https://tpemb.com/*`
 *   - `/api/tp/suggest/*` -> `https://suggest.apistp.com/*`
 *   - `/api/tp/img/*`     -> `https://img.wway.io/*`
 *   - `/api/tp/brand/*`   -> `https://brand.travelpayouts.com/*`
 *   - `/api/tp/em/*`      -> `https://emrldtp.cc/*`
 *   - `/api/tp/*`         -> `https://tpwdg.com/*`
 */

const ROUTE_TABLE = [
  { prefix: "/gg", base: "https://tpo.gg" },
  { prefix: "/emb", base: "https://tpemb.com" },
  { prefix: "/suggest", base: "https://suggest.apistp.com" },
  { prefix: "/img", base: "https://img.wway.io" },
  { prefix: "/brand", base: "https://brand.travelpayouts.com" },
  { prefix: "/em", base: "https://emrldtp.cc" },
];

function resolveUpstream(rawPath) {
  for (const entry of ROUTE_TABLE) {
    if (rawPath === entry.prefix || rawPath.startsWith(`${entry.prefix}/`)) {
      const stripped = rawPath.slice(entry.prefix.length) || "/";
      return { base: entry.base, path: stripped };
    }
  }
  return { base: "https://tpwdg.com", path: rawPath || "/" };
}

function rewriteProxyHosts(text, origin) {
  const proxyRoot = `${origin}/api/tp`;
  return text
    .replace(/(?:https?:)?\/\/tpwdg\.com/g, proxyRoot)
    .replace(/(?:https?:)?\/\/tpo\.gg/g, `${proxyRoot}/gg`)
    .replace(/(?:https?:)?\/\/tpemb\.com/g, `${proxyRoot}/emb`)
    .replace(/(?:https?:)?\/\/suggest\.apistp\.com/g, `${proxyRoot}/suggest`)
    .replace(/(?:https?:)?\/\/img\.wway\.io/g, `${proxyRoot}/img`)
    .replace(/(?:https?:)?\/\/brand\.travelpayouts\.com/g, `${proxyRoot}/brand`)
    .replace(/(?:https?:)?\/\/emrldtp\.cc/g, `${proxyRoot}/em`);
}

function isRewritableText(contentType) {
  return /javascript|ecmascript|css|json|html/i.test(contentType || "");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (context.request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": url.origin,
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Accept",
        "Access-Control-Max-Age": "3600",
      },
    });
  }

  // Strip '/api/tp' to resolve upstream host, path, and query parameters
  const rawPath = url.pathname.replace(/^\/api\/tp/, "") || "/";
  const { base: targetBase, path: targetPath } = resolveUpstream(rawPath);
  const targetUrl = `${targetBase}${targetPath}${url.search}`;

  const forwardHeaders = {
    "User-Agent": context.request.headers.get("User-Agent") || "",
    Accept: context.request.headers.get("Accept") || "*/*",
  };

  const acceptLang = context.request.headers.get("Accept-Language");
  if (acceptLang) forwardHeaders["Accept-Language"] = acceptLang;

  const contentTypeReq = context.request.headers.get("Content-Type");
  if (contentTypeReq) forwardHeaders["Content-Type"] = contentTypeReq;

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
  const resHeaders = new Headers(response.headers);
  resHeaders.set("Cache-Control", response.ok ? "public, max-age=3600" : "no-store");
  resHeaders.delete("Set-Cookie");
  resHeaders.delete("Content-Security-Policy");
  resHeaders.delete("X-Frame-Options");
  resHeaders.set("Access-Control-Allow-Origin", url.origin);

  const contentType = resHeaders.get("Content-Type") || "";
  if (response.ok && isRewritableText(contentType)) {
    const rawText = await response.text();
    const rewrittenText = rewriteProxyHosts(rawText, url.origin);
    resHeaders.delete("Content-Length");
    resHeaders.delete("Content-Encoding");
    return new Response(rewrittenText, {
      status: response.status,
      statusText: response.statusText,
      headers: resHeaders,
    });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: resHeaders,
  });
}
