import { expect, type Page } from "@playwright/test";

/** Collects uncaught exceptions, console errors (hydration mismatches included) and failed same-origin requests. Assert it is empty at the end of a test. */
export function watchErrors(page: Page, origin: string) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    const url = new URL(r.url());
    if (url.origin === origin && r.status() >= 400) errors.push(`HTTP ${r.status()}: ${url.pathname}`);
  });
  return errors;
}

const DEFAULT_STUB = { stub: true };

/** Answers the "Try it" proxy locally so tests never reach the live, rate-limited NHL API. */
export function stubProxy(page: Page, body: unknown = DEFAULT_STUB) {
  return page.route("**/api/nhl/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "x-upstream-status": "200" },
      body: JSON.stringify(body),
    }),
  );
}

/**
 * Waits until React has hydrated the page: the global ⌘K/Ctrl+K handler only exists after
 * hydration, so keep pressing it until the search dialog opens, then close it.
 */
export async function waitForHydration(page: Page) {
  const search = page.getByRole("textbox", { name: "Search documentation" });
  await expect(async () => {
    await page.keyboard.press("Control+k");
    await expect(search).toBeVisible({ timeout: 500 });
  }).toPass();
  await page.keyboard.press("Escape");
  await expect(search).toBeHidden();
}

/** Same-page anchors (TOC, heading links, prose) whose target id doesn't exist. */
export function missingAnchors(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="#"]')]
      .map((a) => decodeURIComponent(a.getAttribute("href")!.slice(1)))
      .filter((id) => id && !document.getElementById(id)),
  );
}

/** How many pixels the page is wider than the window (0 when nothing scrolls sideways). */
export function sidewaysOverflow(page: Page) {
  return page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth));
}

export const escapeRegExp = (s: string) => s.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
