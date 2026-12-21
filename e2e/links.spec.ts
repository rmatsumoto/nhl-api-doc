import { expect, test } from "@playwright/test";
import { pages } from "./content";

/**
 * Link and export checks over raw HTTP (no browser), so they stay fast as pages are added.
 */

const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
const NOT_FOUND = /<meta name="robots" content="noindex"/;
const ids = (html: string) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

test("no internal link is broken", async ({ request }) => {
  test.setTimeout(180_000);
  const html = new Map<string, string>();
  for (const p of pages) {
    const res = await request.get(p.url);
    expect(res.status(), p.url).toBe(200);
    const body = await res.text();
    expect(body, `${p.url} rendered the not-found page`).not.toMatch(NOT_FOUND);
    html.set(p.url, body);
  }

  // Every site-relative link, remembered with the first page that uses it.
  const links = new Map<string, string>();
  for (const [from, body] of html) {
    for (const href of hrefs(body)) {
      if (!href.startsWith("/") || href.startsWith("//") || href.startsWith("/_next/")) continue;
      if (!links.has(href)) links.set(href, from);
    }
  }

  const broken: string[] = [];
  for (const [href, from] of links) {
    const [path, hash = ""] = href.split("#");
    let target = html.get(path);
    if (target === undefined) {
      const res = await request.get(path);
      const body = res.ok() ? await res.text() : undefined;
      // Belt and braces: a not-found page served with a 200 would still carry noindex.
      if (body !== undefined && !NOT_FOUND.test(body)) target = body;
    }
    if (target === undefined) broken.push(`${from} → ${href} (not found)`);
    else if (hash && !ids(target).has(decodeURIComponent(hash))) broken.push(`${from} → ${href} (no #${hash})`);
  }
  expect(broken).toEqual([]);
});

test("the sidebar lists exactly the pages in content/docs", async ({ request }) => {
  const body = await (await request.get(pages[0].url)).text();
  const nav = body.match(/<nav aria-label="Documentation"[\s\S]*?<\/nav>/)?.[0] ?? "";
  const listed = hrefs(nav).filter((h) => h.startsWith("/docs/"));
  expect([...listed].sort()).toEqual(pages.map((p) => p.url).sort());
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
