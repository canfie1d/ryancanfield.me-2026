import { test, expect } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  seedUserWithInventoryAccess,
  waitForAnimations,
} from "./fixtures";

// Run modals serially to avoid parallel Sanity loads overwhelming the API.
test.describe.configure({ mode: "serial" });

test.describe("Theme modal", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, 90000);

    test.beforeEach(async ({ page }) => {
      await page.goto("/play/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
    });

    test("opens when themes icon is clicked", async ({ page }) => {
      const themesButton = page.getByRole("button", { name: /themes/i });
      await expect(themesButton).toBeVisible({ timeout: 10000 });
      await themesButton.click();

      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(dialog).toHaveAttribute("aria-modal", "true");
    });

    test("closes when close button is clicked", async ({ page }) => {
      await page.getByRole("button", { name: /themes/i }).click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      await page.getByRole("button", { name: /close/i }).click();
      await expect(page.getByRole("dialog")).not.toBeVisible();
    });

    test("closes when Escape is pressed", async ({ page }) => {
      await page.getByRole("button", { name: /themes/i }).click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).not.toBeVisible();
    });

    test("closes when backdrop is clicked", async ({ page }) => {
      await page.getByRole("button", { name: /themes/i }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await page.locator('[class*="modalBackdrop"]').click({ position: { x: 5, y: 5 } });
      await expect(dialog).not.toBeVisible();
    });

    test("contains an interactive theme option", async ({ page }) => {
      await page.getByRole("button", { name: /themes/i }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(dialog.locator("button, [role='button'], input").first()).toBeVisible({
        timeout: 5000,
      });
    });
  });
});

test.describe("Inventory modal", () => {
  test.beforeEach(async ({ page }) => {
    await seedUserWithInventoryAccess(page);
    await page.goto("/play");
    await expect(page.locator('a[href="/play/about"]')).toBeVisible({ timeout: 10000 });
    await waitForAnimations(page);
  });

  test("opens from the satchel action", async ({ page }) => {
    const inventoryButton = page.getByRole("button", { name: /inventory|satchel/i });
    await expect(inventoryButton).toBeVisible({ timeout: 10000 });
    await inventoryButton.click();
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
  });

  test("shows inventory content and closes", async ({ page }) => {
    await page.getByRole("button", { name: /inventory|satchel/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible({ timeout: 5000 });
    await expect(
      dialog.locator("[class*='empty'], [class*='itemGrid'], [class*='emptyState']"),
    ).toBeVisible({ timeout: 5000 });

    await page.getByRole("button", { name: /close/i }).click();
    await expect(dialog).not.toBeVisible();
  });

  test("shows an item's description when inspecting it", async ({ page }) => {
    await page.getByRole("button", { name: /inventory|satchel/i }).click();
    const dialog = page.getByRole("dialog");
    await dialog.locator('[class*="itemSocketButton"]:not(:disabled)').first().click();

    const description = dialog.locator('[class*="inspectingDescription"]');
    await expect(description).toBeVisible();
    await expect(description).not.toHaveText("");
  });

  test("identifies empty slots as undiscovered items", async ({ page }) => {
    await page.getByRole("button", { name: /inventory|satchel/i }).click();
    await expect(
      page.getByRole("dialog").getByRole("img", { name: "Undiscovered item" }).first(),
    ).toBeVisible();
  });

  test("contains the delete-progress control", async ({ page }) => {
    await page.getByRole("button", { name: /inventory|satchel/i }).click();
    const dialog = page.getByRole("dialog");
    const deleteToggle = dialog.locator("#inventory-delete-progress");

    await expect(deleteToggle).toBeAttached();
    await dialog.getByText(/abandon the journey/i).click();
    await expect(deleteToggle).toBeChecked();
    await expect(dialog.getByRole("button", { name: /stay/i })).toBeVisible();
    await expect(dialog.getByRole("button", { name: /^abandon$/i })).toBeVisible();
  });
});
