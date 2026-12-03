import { test, expect } from "@playwright/test";
import {
  assertSanityContentLoaded,
  contentVisibleSelector,
  waitForAnimations,
} from "./fixtures";

test.describe("Page item unlock flows", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    }, 90000);

    test("lore() and yes() unlock note and the_journey_begins", async ({ page }) => {
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ achievements: [] }),
        });
      });
      await page.goto("/play/about", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      await page.evaluate(() => {
        if (typeof window.lore === "function") {
          window.lore();
          if (typeof window.yes === "function") window.yes();
        }
      });
      await waitForAnimations(page, 300);

      const hasItems = await page.evaluate(() => {
        const inv = localStorage.getItem("inventory-storage");
        const ach = localStorage.getItem("achievement-storage");
        if (!inv || !ach) return false;
        const invData = JSON.parse(inv);
        const achData = JSON.parse(ach);
        const items = invData?.state?.items ?? [];
        const achievements = achData?.state?.achievements ?? [];
        return (
          items.includes("note") &&
          achievements.some((a: { id: string }) => a.id === "the_journey_begins")
        );
      });
      expect(hasItems).toBe(true);
    });

    test("journey: book gives code, then code awards key and scroll", async ({ page }) => {
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ achievements: [] }),
        });
      });
      await page.goto("/play/about", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await page.evaluate(() => {
        if (typeof window.lore === "function") {
          window.lore();
          if (typeof window.yes === "function") window.yes();
        }
      });
      await waitForAnimations(page, 300);

      await page.goto("/play/eryndor", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);
      const bookButton = page.getByRole("button", {
        name: /linking book|select text from the book/i,
      });
      await expect(bookButton).toBeVisible({ timeout: 5000 });
      await bookButton.click();
      await waitForAnimations(page, 300);

      await page.goto("/play/eryndor?code=true", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await page.getByRole("button", { name: /linking book|select text from the book/i }).click();

      const codeInputs = page.locator('main form input[type="text"]:visible');
      await expect(codeInputs).toHaveCount(4, { timeout: 5000 });
      await codeInputs.nth(0).fill("6");
      await codeInputs.nth(1).fill("3");
      await codeInputs.nth(2).fill("7");
      await codeInputs.nth(3).fill("4");
      await waitForAnimations(page, 500);

      const hasKeyAndScroll = await page.evaluate(() => {
        const inv = localStorage.getItem("inventory-storage");
        if (!inv) return false;
        const invData = JSON.parse(inv);
        const items = invData?.state?.items ?? [];
        return items.includes("key") && items.includes("scroll");
      });
      expect(hasKeyAndScroll).toBe(true);
    });

    test("visiting case study unlocks shovel", async ({ page }) => {
      const ALL_WORK_NO_PLAY = {
        id: "all_work_no_play",
        title: "All Work and No Play",
        description: "Visit the work page",
        collectedDate: new Date().toISOString(),
        icon: "axe",
      };
      const ERYNDOR_VISITED = {
        id: "eryndor_visited",
        title: "Eryndor Awaits",
        description: "Visit the journey page",
        collectedDate: new Date().toISOString(),
        icon: "path",
      };
      // Clear username so loadAchievements returns early; Work component adds all_work_no_play on visit
      await page.addInitScript(() => {
        localStorage.setItem("user-storage", JSON.stringify({ state: { username: "" }, version: 1 }));
      });
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            achievements: [ALL_WORK_NO_PLAY, ERYNDOR_VISITED],
          }),
        });
      });
      await page.goto("/play/work", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      // Wait for loadAchievements to complete so hasAchievement("all_work_no_play") is true
      // before navigating to case study (unlock logic depends on it)
      await page.waitForFunction(
        () => {
          const ach = localStorage.getItem("achievement-storage");
          if (!ach) return false;
          const achData = JSON.parse(ach);
          const achievements = achData?.state?.achievements ?? [];
          return achievements.some((a: { id: string }) => a.id === "all_work_no_play");
        },
        { timeout: 10000 }
      );

      await page.goto("/play/work/e2e-case-study", { timeout: 60000 });
      await expect(page.locator(".contentBody")).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page, 500);

      await page.waitForFunction(
        () => {
          const inv = localStorage.getItem("inventory-storage");
          if (!inv) return false;
          const invData = JSON.parse(inv);
          return (invData?.state?.items ?? []).includes("shovel");
        },
        { timeout: 10000 }
      );
    });

    test("viewing writing and clicking articles unlocks quill", async ({ page }) => {
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            achievements: [
              {
                id: "eryndor_visited",
                title: "Eryndor Awaits",
                description: "Visit the journey page",
                collectedDate: new Date().toISOString(),
                icon: "path",
              },
              {
                id: "writers_block",
                title: "Writer's Block",
                description: "Visit the writing page",
                collectedDate: new Date().toISOString(),
                icon: "pen-block",
              },
            ],
          }),
        });
      });
      await page.goto("/play/writing", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      await page.evaluate(() => {
        document.querySelectorAll('a[target="_blank"]').forEach((el) => {
          el.addEventListener("click", (e) => e.preventDefault(), { capture: true });
        });
      });
      const articleCards = page.locator('a[target="_blank"]').filter({ has: page.locator("h3") });
      const count = await articleCards.count();
      for (let i = 0; i < count; i++) {
        await articleCards.nth(i).click();
        await waitForAnimations(page, 200);
      }

      const hasJewelWriting = await page.evaluate(() => {
        const inv = localStorage.getItem("inventory-storage");
        if (!inv) return false;
        const invData = JSON.parse(inv);
        return (invData?.state?.items ?? []).includes("quill");
      });
      expect(hasJewelWriting).toBe(true);
    });

    test("contact form submission unlocks signet", async ({ page }) => {
      await page.route("**/api/get-achievements*", async (route) => {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            achievements: [
              {
                id: "eryndor_visited",
                title: "Eryndor Awaits",
                description: "Visit the journey page",
                collectedDate: new Date().toISOString(),
                icon: "path",
              },
            ],
          }),
        });
      });
      await page.route("**/", async (route) => {
        const request = route.request();
        if (request.method() === "POST" && new URL(request.url()).pathname === "/") {
          await route.fulfill({ status: 200 });
        } else {
          await route.continue();
        }
      });
      await page.goto("/play/contact", { timeout: 60000 });
      await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 15000 });
      await waitForAnimations(page, 500);

      await page.getByLabel(/name/i).first().fill("Test User");
      await page.getByLabel(/email/i).first().fill("test@example.com");
      await page.getByLabel(/message/i).first().fill("Test message");
      await page.getByRole("button", { name: /send|submit/i }).first().click();
      await waitForAnimations(page, 1000);

      const hasSignet = await page.evaluate(() => {
        const inv = localStorage.getItem("inventory-storage");
        if (!inv) return false;
        const invData = JSON.parse(inv);
        return (invData?.state?.items ?? []).includes("signet");
      });
      expect(hasSignet).toBe(true);
    });
  });
});
