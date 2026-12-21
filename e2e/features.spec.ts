import { expect, test, type Page } from "@playwright/test";
import { pages } from "./content";
import { escapeRegExp, sidewaysOverflow, stubProxy, waitForHydration, watchErrors } from "./helpers";

const intro = "/docs/get-started/introduction";
const endpoint = pages.find((p) => p.endpoint && p.sendable)!;
const longGuide = pages.find((p) => p.url === "/docs/get-started/concepts") ?? pages.find((p) => !p.endpoint)!;

test.describe("routing", () => {
  test("/ and /docs redirect to the introduction", async ({ page }) => {
    for (const path of ["/", "/docs"]) {
      await page.goto(path);
      await expect(page).toHaveURL(intro);
    }
  });

  test("an unknown page is a real 404 on the first request", async ({ request }) => {
    // Unique paths, so nothing is served from a cache. next.config.ts rewrites unknown /docs paths
    // so they don't stream a 200 shell first (Cache Components' soft 404).
    const id = Date.now();
    for (const path of [`/docs/no-such-${id}`, `/docs/get-started/no-such-${id}`, `/docs/a/b/c-${id}`]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(404);
      const html = await res.text();
      expect(html).toContain("This page could not be found");
      expect(html).toContain("API Reference"); // rendered inside the site layout
    }
    expect((await request.get(`/docs/no-such-${id}.md`)).status()).toBe(404);
  });

  test("Previous/Next links walk the pages", async ({ page }) => {
    await page.goto(intro);
    const next = page.getByRole("link", { name: /^Next/ });
    const title = (await next.locator("span").last().textContent())!.trim();
    await next.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    await page.getByRole("link", { name: /^Previous/ }).click();
    await expect(page).toHaveURL(intro);
  });

  test("sidebar links navigate client-side", async ({ page }) => {
    await page.goto(intro);
    const sidebar = page.getByRole("navigation", { name: "Documentation" });
    const target = pages.find((p) => p.url !== intro && p.url.split("/").length === 4)!;
    await sidebar.locator(`a[href="${target.url}"]`).click();
    await expect(page).toHaveURL(target.url);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(target.title);
  });
});

test.describe("search", () => {
  test("Ctrl+K opens search; typing filters; Enter navigates", async ({ page }) => {
    await page.goto(intro);
    await waitForHydration(page);
    await page.keyboard.press("Control+k");
    const input = page.getByRole("textbox", { name: "Search documentation" });
    await expect(input).toBeFocused();
    await input.fill(endpoint.title);
    await expect(page.getByRole("option").first()).toContainText(endpoint.title);
    await input.press("Enter");
    await expect(page).toHaveURL(endpoint.url);
    await expect(input).toBeHidden();
  });

  test("Escape closes search, and nonsense finds nothing", async ({ page }) => {
    await page.goto(intro);
    await page.getByRole("button", { name: /Search endpoints/ }).click();
    const input = page.getByRole("textbox", { name: "Search documentation" });
    await input.fill("zzzz-no-match-zzzz");
    await expect(page.getByText("No results")).toBeVisible();
    await input.press("Escape");
    await expect(input).toBeHidden();
  });
});

test("theme toggle switches and persists across reloads", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto(intro);
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/\bdark\b/);
  await page.getByRole("button", { name: "Toggle dark mode" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
});

test("“On this page” highlights the section being read", async ({ page }) => {
  await page.goto(longGuide.url);
  const toc = page.getByRole("navigation", { name: "On this page" });
  const links = toc.getByRole("link");
  expect(await links.count(), `${longGuide.url} needs at least two sections for this test`).toBeGreaterThanOrEqual(2);

  await expect(links.first()).toHaveAttribute("aria-current", "location");
  await expect(toc.locator('[aria-current="location"]')).toHaveCount(1);

  const second = links.nth(1);
  await second.click();
  await expect(second).toHaveAttribute("aria-current", "location");

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(links.last()).toHaveAttribute("aria-current", "location");
  await expect(toc.locator('[aria-current="location"]')).toHaveCount(1);
});

test.describe("“On this page” links", () => {
  /** Opens a long guide and returns its last TOC link, the heading it targets, and where the page should stop. */
  async function lastSection(page: Page) {
    await page.goto(longGuide.url);
    await waitForHydration(page);
    const link = page.getByRole("navigation", { name: "On this page" }).getByRole("link").last();
    const hash = (await link.getAttribute("href"))!;
    const heading = page.locator(`[id="${decodeURIComponent(hash.slice(1))}"]`);
    // The heading's top minus its scroll margin, unless the page ends first.
    const target = await heading.evaluate((el) =>
      Math.min(
        Math.round(el.getBoundingClientRect().top + window.scrollY - Number.parseFloat(getComputedStyle(el).scrollMarginTop)),
        document.documentElement.scrollHeight - window.innerHeight,
      ),
    );
    expect(target, "the section must be far enough down to scroll to").toBeGreaterThan(200);
    return { link, hash, heading, target };
  }

  const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));

  test("animate the scroll to the section and update the URL", async ({ page }) => {
    const { link, hash, heading, target } = await lastSection(page);
    await link.click();
    // Sample the scroll position frame by frame: an animation passes through positions in between.
    const positions = await page.evaluate(
      () =>
        new Promise<number[]>((resolve) => {
          const seen: number[] = [];
          const end = performance.now() + 200;
          const sample = () => {
            seen.push(Math.round(window.scrollY));
            if (performance.now() < end) requestAnimationFrame(sample);
            else resolve(seen);
          };
          requestAnimationFrame(sample);
        }),
    );
    expect(positions.some((y) => y > 1 && y < target - 1), `scroll positions: ${positions.join(", ")}`).toBe(true);
    await expect.poll(() => scrollY(page)).toBeGreaterThanOrEqual(target - 1);
    expect(await scrollY(page)).toBeLessThanOrEqual(target + 1);
    await expect(page).toHaveURL(new RegExp(`${escapeRegExp(hash)}$`));
    await expect(heading).toBeFocused();
  });

  test("jump without animation when the reader prefers reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { link, hash, target } = await lastSection(page);
    await link.click();
    expect(Math.abs((await scrollY(page)) - target)).toBeLessThanOrEqual(1);
    await expect(page).toHaveURL(new RegExp(`${escapeRegExp(hash)}$`));
  });

  test("Back returns to where the reader was", async ({ page }) => {
    const { link } = await lastSection(page);
    await link.click();
    await expect.poll(() => scrollY(page)).toBeGreaterThan(0);
    await page.goBack();
    await expect(page).toHaveURL(longGuide.url);
  });
});

test("Copy page puts the page's Markdown on the clipboard", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(intro);
  await page.getByRole("button", { name: "Copy page", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text.startsWith(`# ${pages.find((p) => p.url === intro)!.title}`)).toBe(true);
});

test.describe("Try it playground", () => {
  test("switches snippet language and shows the response", async ({ page, baseURL }) => {
    const errors = watchErrors(page, new URL(baseURL!).origin);
    await stubProxy(page, { players: [{ id: 8_478_402 }] });
    await page.goto(endpoint.url);

    // The page also holds a hidden copy of the playground for narrow screens.
    const code = page.locator("pre").filter({ visible: true, hasText: /curl|fetch|requests/ });
    await expect(code).toContainText("curl");
    await page.getByRole("tab", { name: "Python" }).click();
    await expect(code).toContainText("import requests");
    await page.getByRole("tab", { name: "JavaScript" }).click();
    await expect(code).toContainText("await fetch(");

    await page.getByRole("button", { name: "Send request" }).click();
    await expect(page.getByText("8478402")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("proxy refuses unknown APIs and unsafe paths without calling upstream", async ({ request }) => {
    expect((await request.get("/api/nhl/evil/v1/anything")).status()).toBe(404);
    expect((await request.get("/api/nhl/web/v1/%3Cscript%3E")).status()).toBe(400);
  });
});

test.describe("mobile layout @mobile", () => {
  test("menu button opens the navigation drawer and a link closes it", async ({ page }) => {
    await page.goto(intro);
    await page.getByRole("button", { name: "Open navigation" }).click();
    const drawer = page.getByRole("navigation", { name: "Documentation" }).last();
    await expect(drawer).toBeVisible();
    const target = pages.find((p) => p.url !== intro && p.url.split("/").length === 4)!;
    await drawer.locator(`a[href="${target.url}"]`).click();
    await expect(page).toHaveURL(target.url);
    await expect(page.getByRole("button", { name: "Close navigation" })).toBeHidden();
  });

  test("endpoint pages show the playground inline", async ({ page }) => {
    await page.goto(endpoint.url);
    await expect(page.getByRole("button", { name: /^(Send request|Fill in )/ })).toBeVisible();
  });

  for (const doc of pages) {
    test(`${doc.url} does not scroll sideways`, async ({ page }) => {
      await page.goto(doc.url);
      expect(await sidewaysOverflow(page)).toBe(0);
    });
  }
});
