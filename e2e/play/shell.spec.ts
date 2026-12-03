import { test, expect } from "@playwright/test";
import { assertSanityContentLoaded } from "./fixtures";

test.describe("Playground shell", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("is titled and hidden from search engines", async ({ page }) => {
      await page.goto("/play");
      await expect(page).toHaveTitle(/Playground/);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    });
  });
});
