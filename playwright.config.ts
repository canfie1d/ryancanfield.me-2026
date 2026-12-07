import { defineConfig, devices } from "@playwright/test";

// Not 3000: a different local app on that port would be tested by mistake.
// The port must be on Sanity's CORS list, or game pages load without content.
const PORT = Number(process.env.E2E_PORT ?? 4173);
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL: BASE_URL,
    // Set E2E_CHANNEL=chrome to use an installed Chrome instead of a downloaded browser.
    channel: process.env.E2E_CHANNEL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Skip web server in UI mode – run `pnpm dev:test` first for instant UI load
  ...(process.env.PLAYWRIGHT_UI
    ? {}
    : {
      webServer: {
        command: `pnpm run dev:test --port ${PORT} --strictPort`,
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 120 * 1000,
      },
    }),
});
