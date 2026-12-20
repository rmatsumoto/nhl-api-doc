import type { NextRequest } from "next/server";
import { cacheLife } from "next/cache";
import { BASES } from "@/lib/request";

/**
 * Same-origin proxy for the docs' "Try it" panel. The NHL APIs send no CORS headers,
 * so browsers can't call them directly. Only the two NHL hosts are reachable.
 */

const SAFE_PATH = /^[A-Za-z0-9._~\-/,]+$/;
const MAX_BYTES = 8 * 1024 * 1024;

type Upstream = { status: number; body: string; contentType: string };

async function fetchNhl(url: string): Promise<Upstream> {
  "use cache";
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "nhl-api-doc (+https://github.com/rmatsumoto/nhl-api-doc)", Accept: "application/json" },
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
    const body = await res.text();
    // Keep good answers for a few minutes; let failures (429, 5xx) retry soon.
    if (res.ok) cacheLife("minutes");
    else cacheLife("seconds");
    if (body.length > MAX_BYTES) {
      return { status: 502, body: JSON.stringify({ error: "Response too large for the playground" }), contentType: "application/json" };
    }
    return { status: res.status, body, contentType: res.headers.get("content-type") ?? "application/json" };
  } catch (e) {
    cacheLife("seconds");
    return { status: 504, body: JSON.stringify({ error: "Upstream request failed", detail: String(e) }), contentType: "application/json" };
  }
}

export async function GET(req: NextRequest, ctx: RouteContext<"/api/nhl/[api]/[...path]">) {
  const { api, path } = await ctx.params;
  if (api !== "web" && api !== "stats") {
    return Response.json({ error: "Unknown API. Use /api/nhl/web/... or /api/nhl/stats/..." }, { status: 404 });
  }
  const joined = "/" + path.join("/");
  if (!SAFE_PATH.test(joined) || joined.includes("..")) {
    return Response.json({ error: "Invalid path" }, { status: 400 });
  }
  const url = BASES[api] + joined + req.nextUrl.search;

  const up = await fetchNhl(url);
  return new Response(up.body, {
    status: up.status,
    headers: {
      "content-type": up.contentType,
      "x-upstream-status": String(up.status),
      "x-upstream-url": url,
      "cache-control": "no-store",
    },
  });
}
