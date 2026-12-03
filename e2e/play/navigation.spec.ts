import { test, expect } from "@playwright/test";
import { assertSanityContentLoaded, waitForAnimations } from "./fixtures";

test.describe("Navigation", () => {
  test.describe.serial("requires Sanity content", () => {
    test("Sanity content is loading", async ({ page }) => {
      await assertSanityContentLoaded(page);
    });

    test("home page loads and displays page previews", async ({ page }) => {
      await page.goto("/play");
      await expect(page).toHaveTitle(/Ryan Canfield/);
      await expect(page.locator('a[href="/play/about"]')).toBeVisible({ timeout: 10000 });
      await waitForAnimations(page);
      await expect(page.locator('a[href="/play/work"]')).toBeVisible();
      await expect(page.locator('a[href="/play/writing"]')).toBeVisible();
      await expect(page.locator('a[href="/play/contact"]')).toBeVisible();
    });

    test("navigates to about page", async ({ page }) => {
      await page.goto("/play");
      await waitForAnimations(page);
      await page.locator('a[href="/play/about"]').first().click();
      await expect(page).toHaveURL(/\/about/);
      await expect(page).toHaveTitle(/Ryan Canfield/);
    });

    test("navigates to work page", async ({ page }) => {
      await page.goto("/play");
      await waitForAnimations(page);
      await page.locator('a[href="/play/work"]').first().click();
      await expect(page).toHaveURL(/\/work/);
    });

    test("navigates to writing page", async ({ page }) => {
      await page.goto("/play");
      await waitForAnimations(page);
      await page.locator('a[href="/play/writing"]').first().click();
      await expect(page).toHaveURL(/\/writing/);
    });

    test("navigates to contact page", async ({ page }) => {
      await page.goto("/play");
      await waitForAnimations(page);
      await page.locator('a[href="/play/contact"]').first().click();
      await expect(page).toHaveURL(/\/contact/);
    });

    test("direct navigation to about page", async ({ page }) => {
      await page.goto("/play/about");
      await expect(page).toHaveURL("/play/about");
    });

    test("direct navigation to work page", async ({ page }) => {
      await page.goto("/play/work");
      await expect(page).toHaveURL("/play/work");
    });

    test("direct navigation to writing page", async ({ page }) => {
      await page.goto("/play/writing");
      await expect(page).toHaveURL("/play/writing");
    });

    test("direct navigation to contact page", async ({ page }) => {
      await page.goto("/play/contact");
      await expect(page).toHaveURL("/play/contact");
    });
  });
});
