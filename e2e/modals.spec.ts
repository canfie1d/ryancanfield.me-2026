import { test, expect } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  seedSettingsButtonAchievement,
  seedUserWithInventoryAccess,
  seedUserWithInventoryAndPageItems,
  unlockPageItemsViaGameplay,
  waitForAnimations,
} from "./fixtures";

// Run modals serially to avoid 4 parallel Sanity loads overwhelming the API
test.describe.configure({ mode: "serial" });

test.describe("Theme modal", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, 90000);

    test("opens when themes icon is clicked", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const themesButton = page.getByRole("button", { name: /themes/i });
      await expect(themesButton).toBeVisible({ timeout: 10000 });
      await themesButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(dialog).toHaveAttribute("aria-modal", "true");
    });

    test("closes when close button is clicked", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const themesButton = page.getByRole("button", { name: /themes/i });
      await themesButton.click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      const closeButton = page.getByRole("button", { name: /close/i });
      await closeButton.click();
      await expect(page.getByRole("dialog")).not.toBeVisible();
    });

    test("closes when Escape key is pressed", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const themesButton = page.getByRole("button", { name: /themes/i });
      await themesButton.click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog")).not.toBeVisible();
    });

    test("closes when backdrop is clicked", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const themesButton = page.getByRole("button", { name: /themes/i });
      await themesButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await page.locator('[class*="modalBackdrop"]').click({ position: { x: 5, y: 5 } });
      await expect(dialog).not.toBeVisible();
    });

    test("theme modal content is visible and interactive", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const themesButton = page.getByRole("button", { name: /themes/i });
      await themesButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      const interactiveElements = dialog.locator("button, [role='button'], input");
      await expect(interactiveElements.first()).toBeVisible({ timeout: 5000 });
    });
  });
});

test.describe("Inventory modal", () => {
  test.beforeEach(async ({ page }) => {
    await seedUserWithInventoryAccess(page);
  });

  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, 90000);

    test("opens when satchel icon is clicked", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const inventoryButton = page.getByRole("button", { name: /inventory|satchel/i });
      await expect(inventoryButton).toBeVisible({ timeout: 10000 });
      await inventoryButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
    });

    test("shows empty state or items and can be closed", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const inventoryButton = page.getByRole("button", { name: /inventory|satchel/i });
      await expect(inventoryButton).toBeVisible({ timeout: 10000 });
      await inventoryButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(
        dialog.locator("[class*='empty'], [class*='itemGrid'], [class*='emptyState']")
      ).toBeVisible({ timeout: 5000 });
      const closeButton = page.getByRole("button", { name: /close/i });
      await closeButton.click();
      await expect(dialog).not.toBeVisible();
    });
  });
});

test.describe("Settings modal", () => {
  test.beforeEach(async ({ page }) => {
    await seedUserWithInventoryAccess(page);
  });

  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, 90000);

    test("opens when settings icon is clicked", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
    });

    test("is visible, interactive, and can be closed", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      const interactiveElements = dialog.locator("button, [role='switch'], input");
      await expect(interactiveElements.first()).toBeVisible({ timeout: 5000 });
      const closeButton = page.getByRole("button", { name: /close/i });
      await closeButton.click();
      await expect(dialog).not.toBeVisible();
    });
  });

});

test.describe("Settings modal socket toggles (About, Work, Writing, Contact)", () => {
  test.beforeEach(async ({ page }) => {
    await seedSettingsButtonAchievement(page);
  });

  test.describe.serial("toggle behavior (requires Sanity + case study + articles)", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, { timeout: 90000 });

    test("unlock page items via gameplay", async ({ page }) => {
      await unlockPageItemsViaGameplay(page);
    }, { timeout: 120000 });

    test("all four sockets show Place checkboxes in off state when items are in inventory", async ({
      page,
    }) => {
      await unlockPageItemsViaGameplay(page);
      await waitForAnimations(page, 300);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await waitForAnimations(page, 500);

      const placeCheckboxes = dialog.getByRole("checkbox", { name: /place/i });
      await expect(placeCheckboxes).toHaveCount(4, { timeout: 5000 });
    }, { timeout: 120000 });

    test("About socket: place shows item icon, remove shows Place checkbox", async ({ page }) => {
      await unlockPageItemsViaGameplay(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const placeAboutCheckbox = page.getByRole("checkbox", {
        name: /place.*crumpled scroll.*about/i,
      });
      await placeAboutCheckbox.click();
      await waitForAnimations(page, 300);

      const removeAboutCheckbox = page.getByRole("checkbox", {
        name: /remove.*crumpled scroll.*about/i,
      });
      await expect(removeAboutCheckbox).toBeVisible({ timeout: 3000 });

      await removeAboutCheckbox.click();
      await waitForAnimations(page, 300);

      const placeAboutAgain = page.getByRole("checkbox", {
        name: /place.*crumpled scroll.*about/i,
      });
      await expect(placeAboutAgain).toBeVisible({ timeout: 3000 });
    }, { timeout: 120000 });

    test("Work socket: place shows item icon, remove shows Place checkbox", async ({ page }) => {
      await unlockPageItemsViaGameplay(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const placeWorkCheckbox = page.getByRole("checkbox", {
        name: /place.*shovel.*work/i,
      });
      await placeWorkCheckbox.click();
      await waitForAnimations(page, 300);

      const removeWorkCheckbox = page.getByRole("checkbox", {
        name: /remove.*shovel.*work/i,
      });
      await expect(removeWorkCheckbox).toBeVisible({ timeout: 3000 });

      await removeWorkCheckbox.click();
      await waitForAnimations(page, 300);

      const placeWorkAgain = page.getByRole("checkbox", {
        name: /place.*shovel.*work/i,
      });
      await expect(placeWorkAgain).toBeVisible({ timeout: 3000 });
    }, { timeout: 120000 });

    test("Writing socket: place shows item icon, remove shows Place checkbox", async ({ page }) => {
      await unlockPageItemsViaGameplay(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const placeWritingCheckbox = page.getByRole("checkbox", {
        name: /place.*quill.*writing/i,
      });
      await placeWritingCheckbox.click();
      await waitForAnimations(page, 300);

      const removeWritingCheckbox = page.getByRole("checkbox", {
        name: /remove.*quill.*writing/i,
      });
      await expect(removeWritingCheckbox).toBeVisible({ timeout: 3000 });

      await removeWritingCheckbox.click();
      await waitForAnimations(page, 300);

      const placeWritingAgain = page.getByRole("checkbox", {
        name: /place.*quill.*writing/i,
      });
      await expect(placeWritingAgain).toBeVisible({ timeout: 3000 });
    }, { timeout: 120000 });

    test("Contact socket: place shows item icon, remove shows Place checkbox", async ({ page }) => {
      await unlockPageItemsViaGameplay(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const placeContactCheckbox = page.getByRole("checkbox", {
        name: /place.*signet.*contact/i,
      });
      await placeContactCheckbox.click();
      await waitForAnimations(page, 300);

      const removeContactCheckbox = page.getByRole("checkbox", {
        name: /remove.*signet.*contact/i,
      });
      await expect(removeContactCheckbox).toBeVisible({ timeout: 3000 });

      await removeContactCheckbox.click();
      await waitForAnimations(page, 300);

      const placeContactAgain = page.getByRole("checkbox", {
        name: /place.*signet.*contact/i,
      });
      await expect(placeContactAgain).toBeVisible({ timeout: 3000 });
    }, { timeout: 120000 });
  });
});

test.describe("Settings modal socket checkboxes (seeded items, fast)", () => {
  test.beforeEach(async ({ page }) => {
    await seedUserWithInventoryAndPageItems(page);
  });

  test.describe.serial("checkbox toggle with seeded page items", () => {
    test("About checkbox: click to place, click again to remove", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const placeAboutCheckbox = page.getByRole("checkbox", {
        name: /place.*crumpled scroll.*about/i,
      });
      await expect(placeAboutCheckbox).toBeVisible({ timeout: 3000 });
      await expect(placeAboutCheckbox).not.toBeChecked();

      await placeAboutCheckbox.click();
      await waitForAnimations(page, 300);

      const removeAboutCheckbox = page.getByRole("checkbox", {
        name: /remove.*crumpled scroll.*about/i,
      });
      await expect(removeAboutCheckbox).toBeVisible({ timeout: 3000 });
      await expect(removeAboutCheckbox).toBeChecked();

      await removeAboutCheckbox.click();
      await waitForAnimations(page, 300);

      const placeAboutAgain = page.getByRole("checkbox", {
        name: /place.*crumpled scroll.*about/i,
      });
      await expect(placeAboutAgain).toBeVisible({ timeout: 3000 });
      await expect(placeAboutAgain).not.toBeChecked();
    });
  });
});
