import { test, expect } from "@playwright/test";
import { assertSanityContentLoaded, contentVisibleSelector } from "./fixtures";

test.describe("Content loading", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("about page loads content from Sanity", async ({ page }) => {
      await page.goto("/play/about");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await expect(page.locator('[role="tablist"]')).toBeVisible();
    });

    test("work page loads content from Sanity", async ({ page }) => {
      await page.goto("/play/work");
      await expect(page.locator("main")).toBeVisible({ timeout: 15000 });
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
    });

    test("writing page loads content from Sanity", async ({ page }) => {
      await page.goto("/play/writing");
      await expect(page.locator("main")).toBeVisible({ timeout: 15000 });
      await expect(page.locator(contentVisibleSelector).first()).toBeVisible({ timeout: 15000 });
    });

    test("contact page loads and shows form", async ({ page }) => {
      await page.goto("/play/contact");
      await expect(page.locator("main")).toBeVisible({ timeout: 15000 });
      // Use main form to avoid matching the hidden Netlify honeypot form in __root.tsx
      await expect(page.locator("main form")).toBeVisible({ timeout: 10000 });
    });

    test("eryndor page loads content", async ({ page }) => {
      await page.goto("/play/eryndor");
      await expect(page.locator("main")).toBeVisible({ timeout: 15000 });
      // Eryndor page uses GameContentBody with .parchment (game mode layout)
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
    });
  });
});
