import { test, expect } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  seedUserWithInventoryAccess,
  waitForAnimations,
} from "./fixtures";
import { ACHIEVEMENTS } from "../src/data/achievements";

/** Assert that the given achievement ID exists in localStorage achievement-storage */
async function expectAchievementCollected(
  page: import("@playwright/test").Page,
  achievementId: string
) {
  await page.waitForFunction(
    (id) => {
      try {
        const raw = localStorage.getItem("achievement-storage");
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        const achievements = parsed?.state?.achievements ?? [];
        return achievements.some((a: { id: string }) => a.id === id);
      } catch {
        return false;
      }
    },
    achievementId,
    { timeout: 10000 }
  );
  const hasAchievement = await page.evaluate(
    (id) => {
      try {
        const raw = localStorage.getItem("achievement-storage");
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        const achievements = parsed?.state?.achievements ?? [];
        return achievements.some((a: { id: string }) => a.id === id);
      } catch {
        return false;
      }
    },
    achievementId
  );
  expect(hasAchievement, `Expected achievement "${achievementId}" to be collected`).toBe(true);
}

test.describe("Achievement collection", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("first_timer - visiting any page", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "first_timer");
    });

    test("about_face - visiting about page", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "about_face");
    });

    test("all_work_no_play - visiting work page", async ({ page }) => {
      await page.goto("/work");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "all_work_no_play");
    });

    test("writers_block - visiting writing page", async ({ page }) => {
      await page.goto("/writing");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "writers_block");
    });

    test("reach_out - visiting contact page", async ({ page }) => {
      await page.goto("/contact");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "reach_out");
    });

    test("so_studious - visiting case study page", async ({ page }) => {
      await page.goto("/work");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const caseStudyLinks = page.locator('a[href^="/work/"]');
      const count = await caseStudyLinks.count();
      if (count === 0) {
        test.skip(true, "No case study links on work page (seed Sanity with case studies)");
      }
      await caseStudyLinks.first().click();
      await expect(page).toHaveURL(/\/work\/.+/);
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "so_studious");
    });

    test("lost_and_found - visiting 404 page", async ({ page }) => {
      await page.goto("/nonexistent-page-404");
      await expect(page).toHaveURL(/nonexistent-page-404/);
      await waitForAnimations(page, 500);
      await expectAchievementCollected(page, "lost_and_found");
    });

    test("number_cruncher - visiting /6374", async ({ page }) => {
      await page.goto("/6374");
      await expect(page).toHaveURL("/6374");
      await expect(page.locator("text=traced the numbers")).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "number_cruncher");
    });

    test("power_user - using shortcut to navigate", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      await page.keyboard.press("1");
      await expect(page).toHaveURL(/\/about/);
      await expectAchievementCollected(page, "power_user");
    });

    test("konami_code - entering Konami code", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press("ArrowUp");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowLeft");
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("b");
      await page.keyboard.press("a");
      await expectAchievementCollected(page, "konami_code");
    });

    test("copy_pasta - copying color hex", async ({ page }) => {
      // Ensure normal mode so ColorMenu is visible (hidden when game mode active)
      await page.addInitScript(() => {
        localStorage.setItem(
          "game-mode-storage",
          JSON.stringify({
            state: { allGameModesActive: false, activeGameModes: { about: false, work: false, writing: false, contact: false }, cursor: "default" },
            version: 1,
          })
        );
        localStorage.setItem("page-sockets-storage", JSON.stringify({ state: { placedItems: {} }, version: 1 }));
      });
      await page.goto("/about");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const colorLabel = page.locator("button").filter({ hasText: /^#[0-9a-fA-F]{6}$/ }).first();
      await colorLabel.click();
      await expectAchievementCollected(page, "copy_pasta");
    });

    test("custom - opening color picker and choosing a color", async ({ page }) => {
      await page.goto("/about");
      const eyedropperButton =
        page.getByTestId("color-picker-trigger").or(
          page.getByRole("button", { name: /choose.*color|eyedropper/i })
        );
      await expect(eyedropperButton.first()).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await eyedropperButton.first().click();
      await expect(page.getByTestId("color-picker")).toBeVisible({
        timeout: 5000,
      });
      // Achievement is awarded on color change, not just opening the picker.
      // Click in the saturation area (large color square) to trigger onChange.
      const colorPicker = page.getByTestId("color-picker");
      await colorPicker.locator("[class*='saturation']").first().click({ position: { x: 50, y: 50 } });
      await expectAchievementCollected(page, "custom");
    });

    test("fresh_coat - choosing a theme", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      // Theme button label comes from Sanity (e.g. "Themes")
      const themesButton = page.getByRole("button", { name: /themes/i });
      await themesButton.click();
      const themeOption = page.getByRole("dialog").locator("button").filter({ hasText: /./ }).first();
      await themeOption.click();
      await expectAchievementCollected(page, "fresh_coat");
    });

    test("picky_picky - opening inventory modal", async ({ page }) => {
      await seedUserWithInventoryAccess(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      await expectAchievementCollected(page, "picky_picky");
    });

    test("gatherer - opening inventory", async ({ page }) => {
      await seedUserWithInventoryAccess(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      // Inventory button label comes from Sanity (e.g. "Satchel")
      const inventoryButton = page.getByRole("button", { name: /satchel|inventory/i });
      await inventoryButton.click();
      await expect(page.getByRole("dialog")).toBeVisible({ timeout: 5000 });
      await expectAchievementCollected(page, "gatherer");
    });

    test("octocat_abides - clicking GitHub link", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      // Use href selector: Sanity label may be "The Source" or other, not "GitHub"
      const githubLink = page.locator('a[href*="github.com"]').first();
      await githubLink.click();
      await expectAchievementCollected(page, "octocat_abides");
    });

    test("link_up - clicking LinkedIn link", async ({ page }) => {
      await page.goto("/about");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      // Use href selector: Sanity label may be "LinkedIn Profile", not "LinkedIn"
      const linkedinLink = page.locator('a[href*="linkedin.com"]').first();
      await linkedinLink.click();
      await expectAchievementCollected(page, "link_up");
    });

    test("git_good - opening GitHub contributions modal", async ({ page }) => {
      await page.goto("/work");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const githubButton = page.getByRole("button", { name: /github|contributions/i }).first();
      await githubButton.click();
      await expect(page.locator("canvas")).toBeVisible({ timeout: 15000 });
      await expectAchievementCollected(page, "git_good");
    });

    test("feeding_back - clicking poll option in GitHub modal", async ({ page }) => {
      await page.goto("/work");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const githubButton = page.getByRole("button", { name: /github|contributions/i }).first();
      await githubButton.click();
      await expect(page.locator("canvas")).toBeVisible({ timeout: 15000 });
      const yesButton = page.getByRole("button", { name: /\( Y \)/ });
      await yesButton.click();
      await expectAchievementCollected(page, "feeding_back");
    });

    test("finders_keepers - hovering hidden button after choosing N", async ({ page }) => {
      await page.goto("/work");
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      const githubButton = page.getByRole("button", { name: /github|contributions/i }).first();
      await githubButton.click();
      await expect(page.locator("canvas")).toBeVisible({ timeout: 15000 });
      const noButton = page.getByRole("button", { name: /\( N \)/ });
      await noButton.click();
      const closeButton = page.getByRole("button", { name: /close/i });
      await closeButton.click();
      await page.waitForTimeout(300);
      const vanishingButton = page.locator('button[class*="vanishing"]');
      await vanishingButton.hover();
      await expectAchievementCollected(page, "finders_keepers");
    });

    test("lock_down and fully_custom - locking all four colors", async ({ page }) => {
      // Clear username so loadAchievements() returns early and doesn't overwrite
      // achievements we add locally (root __root.tsx calls loadAchievements on mount)
      // Reset theme lockedColors so we start at 0 (serial tests can leave state from
      // custom/fresh_coat; lock toggles by hex so duplicates would reduce count)
      // Ensure game mode is off so ColorMenu (with lock button) is visible on all pages
      await page.addInitScript(() => {
        localStorage.setItem(
          "user-storage",
          JSON.stringify({ state: { username: "" }, version: 1 })
        );
        const theme = JSON.parse(localStorage.getItem("theme-storage") || "{}");
        if (theme.state) {
          theme.state.lockedColors = [];
          localStorage.setItem("theme-storage", JSON.stringify(theme));
        }
        localStorage.setItem(
          "game-mode-storage",
          JSON.stringify({
            state: {
              allGameModesActive: false,
              activeGameModes: { about: false, work: false, writing: false, contact: false },
              cursor: "default",
            },
            version: 1,
          })
        );
        // Page-sockets is source of truth for game mode; empty so ColorMenu stays visible
        localStorage.setItem("page-sockets-storage", JSON.stringify({ state: { placedItems: {} }, version: 1 }));
      });
      // Stub add-achievement API to avoid network delay (achievement is still saved locally)
      await page.route("**/api/add-achievement*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ msg: "Achievement added" }),
        });
      });
      // Stub get-achievements (loadAchievements won't run due to empty username, but
      // route prevents any stray fetches from overwriting)
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ achievements: [] }),
        });
      });

      await page.goto("/");
      const lockButtons = page.getByRole("button", { name: /lock.*color/i });
      await expect(lockButtons.first()).toBeVisible({ timeout: 10000 });
      await expect(lockButtons).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        await lockButtons.nth(i).click();
        await waitForAnimations(page, 200);
      }
      // Allow React effect, addAchievement fetch, and zustand persist to flush after 4th lock
      await waitForAnimations(page, 3000);
      await expectAchievementCollected(page, "lock_down");
      await expectAchievementCollected(page, "fully_custom");
    });

    test("chalice - toggling delete progress in settings", async ({ page }) => {
      await seedUserWithInventoryAccess(page);
      await page.goto("/");
      await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      const settingsButton = page.getByTestId("settings-button");
      await expect(settingsButton).toBeVisible({ timeout: 10000 });
      await settingsButton.click();
      const deleteToggle = page.getByRole("dialog").locator('label[for="delete-progress"]');
      await deleteToggle.click();
      await expectAchievementCollected(page, "chalice");
    });

    test("no_code_needed - visiting eryndor without code param", async ({ page }) => {
      await page.goto("/eryndor");
      await expect(page).toHaveURL("/eryndor");
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page);
      await expectAchievementCollected(page, "no_code_needed");
    });

  });
});

test.describe("Achievement definitions from Sanity", () => {
  test("all achievements have required fields for lookup", () => {
    for (const a of ACHIEVEMENTS) {
      expect(a.id, `Achievement missing id: ${JSON.stringify(a)}`).toBeDefined();
      expect(a.title, `Achievement ${a.id} missing title`).toBeDefined();
      expect(a.description, `Achievement ${a.id} missing description`).toBeDefined();
      expect(a.icon, `Achievement ${a.id} missing icon`).toBeDefined();
    }
  });
});
