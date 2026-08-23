import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  waitForAnimations,
} from "./fixtures";

/**
 * Seeds the sword so the current ScreenVineFrame cut flow can be tested.
 * Uses DevPanel (Cmd+Shift+D) to verify vineCut state.
 */
async function seedSword(page: Page) {
  await page.addInitScript(() => {
    const vineCut: Record<string, boolean> = {
      layout: false,
      about: false,
      work: false,
      writing: false,
      contact: false,
      eryndor: false,
      "404": false,
    };
    localStorage.setItem(
      "game-storage",
      JSON.stringify({
        state: {
          vineCut,
          hadVinesCutBeforeSwitch: false,
        },
        version: 0,
      })
    );

    localStorage.setItem(
      "inventory-storage",
      JSON.stringify({
        state: { items: ["sword", "sword-gem"] },
        version: 0,
      })
    );

    localStorage.setItem(
      "page-sockets-storage",
      JSON.stringify({
        state: { placedItems: { about: "scroll", work: "shovel", writing: "quill", contact: "signet" } },
        version: 0,
      })
    );
  });
}

function getVineCutFromStorage(page: Page) {
  return page.evaluate(() => {
    const raw = localStorage.getItem("game-storage");
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data?.state?.vineCut ?? null;
  });
}

test.describe("Page preview vine cut", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("cutting preview vines preserves normal navigation", async ({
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

      await seedSword(page);
      await page.goto("/about", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      // Apply the Eryndor theme through the dev-only state editor.
      await page.keyboard.press("Meta+Shift+D");
      await waitForAnimations(page, 200);
      await page.getByRole("combobox", { name: "preset" }).selectOption("eryndor");
      await page.getByRole("button", { name: "Close debug panel" }).click();

      const vineCutBefore = await getVineCutFromStorage(page);
      expect(vineCutBefore?.work).toBe(false);

      const workPreview = page.locator('aside[data-page="work"]');
      const workPreviewLink = page.locator('aside[data-page="work"] a[href="/work"]');
      await expect(workPreviewLink).toBeVisible({ timeout: 5000 });
      await workPreview.locator('[class*="cutZone"]').first().click();

      const vineCutAfterFirstClick = await getVineCutFromStorage(page);
      expect(vineCutAfterFirstClick?.work).toBe(true);

      await workPreviewLink.click();
      await waitForAnimations(page, 500);
      await expect(page).toHaveURL(/\/work/);
    });
  });
});
