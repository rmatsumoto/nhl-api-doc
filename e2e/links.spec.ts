import { expect, test, type APIRequestContext } from "@playwright/test";
import { pages } from "./content";

/**
 * Link and export checks over raw HTTP (no browser), so they stay fast as pages are added.
 */

const NOT_FOUND = /<meta name="robots" content="noindex"/;
const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replaceAll("&amp;", "&"));
const ids = (html: string) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const isSiteLink = (href: string) => href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/_next/");
const byText = (a: string, b: string) => a.localeCompare(b);

/** HTML of a path, or undefined when it's missing (an error status, or a not-found page sent with 200). */
async function fetchPage(request: APIRequestContext, path: string): Promise<string | undefined> {
  const res = await request.get(path);
  if (!res.ok()) return undefined;
  const body = await res.text();
  return NOT_FOUND.test(body) ? undefined : body;
}

/** Every site-relative link on the given pages that leads to a missing page or #section. */
async function brokenLinks(request: APIRequestContext, html: Map<string, string>): Promise<string[]> {
  // Each link, remembered with the first page that uses it.
  const links = new Map<string, string>();
  for (const [from, body] of html) {
    for (const href of hrefs(body).filter(isSiteLink)) if (!links.has(href)) links.set(href, from);
  }
  const broken: string[] = [];
  for (const [href, from] of links) {
    const [path, hash = ""] = href.split("#", 2);
    const target = html.get(path) ?? (await fetchPage(request, path));
    if (target === undefined) broken.push(`${from} → ${href} (not found)`);
    else if (hash && !ids(target).has(decodeURIComponent(hash))) broken.push(`${from} → ${href} (no #${hash})`);
  }
  return broken;
}

test("every page is served, and no internal link is broken", async ({ request }) => {
  test.setTimeout(180_000);
  const html = new Map<string, string>();
  for (const url of ["/", ...pages.map((p) => p.url)]) html.set(url, (await fetchPage(request, url)) ?? "");
  const missing = [...html].filter(([, body]) => body === "").map(([url]) => url);
  expect(missing, "pages that are missing or render the not-found page").toEqual([]);
  expect(await brokenLinks(request, html)).toEqual([]);
});

test("the sidebar lists exactly the pages in content/docs", async ({ request }) => {
  const body = await (await request.get(pages[0].url)).text();
  const nav = /<nav aria-label="Documentation"[\s\S]*?<\/nav>/.exec(body)?.[0] ?? "";
  const listed = hrefs(nav).filter((h) => h.startsWith("/docs/"));
  expect(listed.toSorted(byText)).toEqual(pages.map((p) => p.url).toSorted(byText));
});

for (const doc of pages) {
  test(`Markdown export ${doc.url}.md`, async ({ request }) => {
    const res = await request.get(`${doc.url}.md`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("text/markdown");
    expect((await res.text()).startsWith(`# ${doc.title}\n`)).toBe(true);
  });
}

test("llms.txt links every page", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  const missing = pages.filter((p) => !body.includes(`${p.url}.md`) && !body.includes(`${p.url})`)).map((p) => p.url);
  expect(missing).toEqual([]);
});

test("llms-full.txt contains every page", async ({ request }) => {
  const res = await request.get("/llms-full.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  const missing = pages.filter((p) => !body.includes(`# ${p.title}\n`)).map((p) => p.url);
  expect(missing).toEqual([]);
});
