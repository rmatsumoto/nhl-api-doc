import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against a production build.
 *
 * By default Playwright builds the site and serves it on PORT (3200, so it doesn't clash
 * with `npm run dev` or `npm start` on 3000). Set E2E_BASE_URL to test a server that is
 * already running instead, e.g. `E2E_BASE_URL=http://localhost:3000 npm run test:e2e`.
 *
 * The NHL API is never called: tests that press "Send request" stub the proxy.
 */

const PORT = Number(process.env.E2E_PORT ?? 3200);
const external = process.env.E2E_BASE_URL;
const baseURL = external ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, grepInvert: /@mobile/ },
    // Only the layout-specific tests run on the phone-sized project.
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
  webServer: external
    ? undefined
    : {
        command: `npm run build && npm run start -- -p ${PORT}`,
        url: `${baseURL}/docs/get-started/introduction`,
        timeout: 300_000,
        reuseExistingServer: !process.env.CI,
        stdout: "ignore",
        stderr: "pipe",
      },
});
