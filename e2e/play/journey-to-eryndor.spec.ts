import { test, expect } from "@playwright/test";
import { assertSanityContentLoaded } from "./fixtures";

test.describe("Journey to Eryndor", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("eryndor page loads", async ({ page }) => {
      await page.goto("/play/eryndor");
      await expect(page).toHaveURL("/play/eryndor");
      await expect(page).toHaveTitle(/Ryan Canfield/);
    });
  });
});
