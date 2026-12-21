import type { Page } from "@playwright/test";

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

/** Answers the "Try it" proxy locally so tests never reach the live, rate-limited NHL API. */
export function stubProxy(page: Page, body: unknown = { stub: true }) {
  return page.route("**/api/nhl/**", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "x-upstream-status": "200" },
      body: JSON.stringify(body),
    }),
  );
}
