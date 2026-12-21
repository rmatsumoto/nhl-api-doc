import { expect, test, type Page } from "@playwright/test";
import { pages, type ExpectedPage } from "./content";
import { escapeRegExp, missingAnchors, sidewaysOverflow, stubProxy, waitForHydration, watchErrors } from "./helpers";

test("every Markdown file in content/docs is a page", () => {
  expect(pages.length).toBeGreaterThan(0);
  const urls = pages.map((p) => p.url);
  expect(new Set(urls).size, "two files map to the same URL").toBe(urls.length);
  const untitled = pages.filter((p) => p.title === "undefined").map((p) => p.file);
  expect(untitled, "files with no title").toEqual([]);
});

/** Opens a page and checks what every page must have. Returns the errors seen so far. */
async function openPage(page: Page, doc: ExpectedPage, origin: string) {
  const errors = watchErrors(page, origin);
  await stubProxy(page);

  const res = await page.goto(doc.url);
  expect(res?.status()).toBe(200);
  await waitForHydration(page);

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(doc.title);
  await expect(page).toHaveTitle(new RegExp(escapeRegExp(doc.title)));
  const sidebar = page.getByRole("navigation", { name: "Documentation" });
  await expect(sidebar.locator(`a[href="${doc.url}"]`)).toHaveAttribute("aria-current", "page");
  expect(await missingAnchors(page), "anchors with no matching id").toEqual([]);
  expect(await sidewaysOverflow(page), "page scrolls sideways").toBe(0);
  return errors;
}

for (const doc of pages.filter((p) => !p.endpoint)) {
  test(`renders ${doc.url}`, async ({ page, baseURL }) => {
    const errors = await openPage(page, doc, new URL(baseURL!).origin);
    expect(errors).toEqual([]);
  });
}

for (const doc of pages.filter((p) => p.endpoint && p.sendable)) {
  test(`renders ${doc.url} and sends a request`, async ({ page, baseURL }) => {
    const errors = await openPage(page, doc, new URL(baseURL!).origin);
    await page.getByRole("button", { name: "Send request" }).click();
    await expect(page.getByText('"stub": true')).toBeVisible();
    expect(errors).toEqual([]);
  });
}

for (const doc of pages.filter((p) => p.endpoint && !p.sendable)) {
  test(`renders ${doc.url} and asks for missing values`, async ({ page, baseURL }) => {
    const errors = await openPage(page, doc, new URL(baseURL!).origin);
    await expect(page.getByRole("button", { name: /^Fill in / })).toBeDisabled();
    expect(errors).toEqual([]);
  });
}
