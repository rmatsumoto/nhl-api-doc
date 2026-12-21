import { expect, test } from "@playwright/test";
import { pages } from "./content";
import { stubProxy, watchErrors } from "./helpers";

test("every Markdown file in content/docs is a page", () => {
  expect(pages.length).toBeGreaterThan(0);
  const urls = pages.map((p) => p.url);
  expect(new Set(urls).size, "two files map to the same URL").toBe(urls.length);
  for (const p of pages) expect(p.title, `${p.file} has no title`).not.toBe("undefined");
});

for (const doc of pages) {
  test(`renders ${doc.url}`, async ({ page, baseURL }) => {
    const errors = watchErrors(page, new URL(baseURL!).origin);
    await stubProxy(page);

    const res = await page.goto(doc.url);
    expect(res?.status()).toBe(200);
    await page.waitForLoadState("networkidle");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(doc.title);
    await expect(page).toHaveTitle(new RegExp(doc.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));

    // The sidebar marks this page as current.
    const sidebar = page.getByRole("navigation", { name: "Documentation" });
    await expect(sidebar.locator(`a[href="${doc.url}"]`)).toHaveAttribute("aria-current", "page");

    // Every same-page anchor (TOC, heading links, prose) points at an element that exists.
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="#"]')]
        .map((a) => decodeURIComponent(a.getAttribute("href")!.slice(1)))
        .filter((id) => id && !document.getElementById(id)),
    );
    expect(missing, "anchors with no matching id").toEqual([]);

    if (doc.endpoint) {
      // The Try-it panel renders; when the examples fill every required field, a request goes through.
      const send = page.getByRole("button", { name: /^(Send request|Fill in )/ });
      await expect(send).toBeVisible();
      if (await send.isEnabled()) {
        await send.click();
        await expect(page.getByText('"stub": true')).toBeVisible();
      }
    }

    expect(errors).toEqual([]);
  });
}
