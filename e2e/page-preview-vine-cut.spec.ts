import { test, expect } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  waitForAnimations,
} from "./fixtures";

/**
 * Seeds Eryndor theme + sword so PagePreview vine cut flow can be tested.
 * Uses DevPanel (Cmd+Shift+D) to verify vineCut state.
 */
async function seedEryndorWithSword(page: import("@playwright/test").Page) {
  await page.addInitScript(() => {
    const loreTheme = {
      name: "eryndor",
      backgroundColors: ["#1a2e1a", "#2d4a2d", "#3d6b3d", "#4a7c4a", "#c8e6c8"],
      textColors: ["#c8e6c8", "#c8e6c8", "#c8e6c8", "#c8e6c8", "#1a2e1a"],
    };
    localStorage.setItem(
      "theme-storage",
      JSON.stringify({
        state: {
          name: loreTheme.name,
          backgroundColors: loreTheme.backgroundColors,
          textColors: loreTheme.textColors,
          lockedColors: [],
        },
        version: 1,
      })
    );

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
          activeGameModes: { about: true, work: true, writing: true, contact: true },
          allGameModesActive: true,
          vineCut,
          hadVinesCutBeforeSwitch: false,
        },
        version: 1,
      })
    );

    localStorage.setItem(
      "inventory-storage",
      JSON.stringify({
        state: { items: ["sword", "sword-gem"] },
        version: 1,
      })
    );

    localStorage.setItem(
      "page-sockets-storage",
      JSON.stringify({
        state: { placedItems: { about: "scroll", work: "shovel", writing: "quill", contact: "signet" } },
        version: 1,
      })
    );
  });
}

function getVineCutFromStorage(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const raw = localStorage.getItem("game-storage");
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data?.state?.vineCut ?? null;
  });
}

test.describe("PagePreview vine cut (DevPanel verification)", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("first click on PagePreview cuts vines, second click navigates; DevPanel shows vineCut state", async ({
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

      await seedEryndorWithSword(page);
      await page.goto("/about", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      // Open DevPanel (Cmd+Shift+D)
      await page.keyboard.press("Meta+Shift+D");
      await waitForAnimations(page, 200);

      // DevPanel should show vineCut.work as false initially
      const vineCutBefore = await getVineCutFromStorage(page);
      expect(vineCutBefore?.work).toBe(false);

      // Find and click the Work PagePreview link specifically (not links in main content)
      const workPreviewLink = page.locator('aside[data-page="work"] a[href="/work"]');
      await expect(workPreviewLink).toBeVisible({ timeout: 5000 });
      await workPreviewLink.click();
      await waitForAnimations(page, 300);

      // Should still be on /about (navigation prevented)
      await expect(page).toHaveURL(/\/about/);

      // vineCut.work should now be true (verify via storage, mirrors DevPanel)
      const vineCutAfterFirstClick = await getVineCutFromStorage(page);
      expect(vineCutAfterFirstClick?.work).toBe(true);

      // Second click should navigate to /work
      await workPreviewLink.click();
      await waitForAnimations(page, 500);
      await expect(page).toHaveURL(/\/work/);
    });
  });
});
