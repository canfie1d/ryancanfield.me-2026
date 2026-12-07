import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  waitForAnimations,
} from "./fixtures";

function getVineCutFromStorage(page: Page) {
  return page.evaluate(() => {
    const raw = localStorage.getItem("game-storage");
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data?.state?.vineCut ?? null;
  });
}

test.describe("Screen vine cut", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("cutting layout vines preserves normal navigation", async ({
      page,
    }) => {
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            achievements: [{ id: "wield", title: "Wield", description: "", collectedDate: null, icon: "" }],
          }),
        });
      });
      await page.route("**/api/get-user-state*", async (route) => {
        await route.fulfill({ status: 404 });
      });
      await page.route("**/api/save-user-state*", async (route) => {
        await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
      });

      await page.goto("/play/about", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      // Apply the Eryndor theme through the dev-only state editor.
      await page.keyboard.press("Meta+Shift+D");
      await waitForAnimations(page, 200);
      await page.getByRole("combobox", { name: "preset" }).selectOption("eryndor");
      await page.getByRole("checkbox", { name: "sword", exact: true }).check();
      await page.getByRole("button", { name: "Close debug panel" }).click();

      const vineCutBefore = await getVineCutFromStorage(page);
      expect(vineCutBefore?.layout).toBe(false);

      const workPreviewLink = page.locator('aside[data-page="work"] a[href="/play/work"]');
      await expect(workPreviewLink).toBeVisible({ timeout: 5000 });
      await page.locator('[class*="cutZone"]').first().dispatchEvent("mouseover");

      const vineCutAfterFirstClick = await getVineCutFromStorage(page);
      expect(vineCutAfterFirstClick?.layout).toBe(true);

      await workPreviewLink.click();
      await waitForAnimations(page, 500);
      await expect(page).toHaveURL(/\/work/);
    });
  });
});
