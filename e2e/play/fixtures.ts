import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

/** Main content in either the normal portfolio lane or game lane. */
export const contentVisibleSelector = '.contentBody, [class*="parchment"]';

/**
 * Confirms the live Sanity-backed content required by the E2E suite is available.
 * Keep this as the first test in serial groups that depend on CMS content.
 */
export async function assertSanityContentLoaded(page: Page) {
  await page.goto("/play/about", { timeout: 60000 });
  await expect(
    page.locator(contentVisibleSelector),
    "Sanity content should be visible (check the configured dataset and CORS origins)",
  ).toBeVisible({ timeout: 30000 });
}

/** Waits for page and modal animations to settle before interaction. */
export async function waitForAnimations(page: Page, ms = 1000) {
  await page.waitForTimeout(ms);
}

const THE_JOURNEY_BEGINS_ACHIEVEMENT = {
  id: "the_journey_begins",
  title: "The Journey Begins",
  description: "Find the start of the journey",
  collectedDate: new Date().toISOString(),
  icon: "compass",
};

/**
 * Seeds the progress lookup and journey milestone required to display the
 * canonical inventory/satchel action. Remote reads and writes are isolated.
 */
export async function seedUserWithInventoryAccess(page: Page) {
  await page.route("**/api/get-achievements*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ achievements: [THE_JOURNEY_BEGINS_ACHIEVEMENT] }),
    });
  });
  await page.route("**/api/get-user-state*", async (route) => {
    await route.fulfill({ status: 404 });
  });
  await page.route("**/api/save-user-state*", async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });

  await page.addInitScript((achievement) => {
    localStorage.setItem(
      "user-storage",
      JSON.stringify({ state: { username: "test-user" }, version: 0 }),
    );
    localStorage.setItem(
      "achievement-storage",
      JSON.stringify({
        state: {
          achievements: [achievement],
          loadingAchievements: false,
          achievementsLookup: null,
          toast: { open: false, title: "", message: "" },
        },
        version: 0,
      }),
    );
    // A placed page item is valid journey progress and independently exposes the satchel.
    localStorage.setItem(
      "page-sockets-storage",
      JSON.stringify({ state: { placedItems: { about: "scroll" } }, version: 0 }),
    );
    localStorage.setItem(
      "inventory-storage",
      JSON.stringify({
        state: { items: ["note"], codeObtainedWithoutCodeParam: false },
        version: 0,
      }),
    );
  }, THE_JOURNEY_BEGINS_ACHIEVEMENT);
}
