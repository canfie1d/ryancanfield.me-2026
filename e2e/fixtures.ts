import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

/** Selector for main content: .contentBody (normal mode) or [class*="parchment"] (game mode) */
export const contentVisibleSelector = '.contentBody, [class*="parchment"]';

/**
 * Prerequisite: Assert Sanity content is loaded and visible.
 * Navigates to /about and waits for the content body (Sanity-rendered content) to appear.
 * Use as the first test in a test.describe.serial() block so other tests skip if this fails.
 */
export async function assertSanityContentLoaded(page: Page) {
  await page.goto("/about", { timeout: 60000 });
  await expect(
    page.locator(contentVisibleSelector),
    "Sanity content should be visible (check CORS origins at sanity.io/manage if empty)"
  ).toBeVisible({ timeout: 30000 });
}

/**
 * Wait for page content animations to complete (fadeIn, motion, etc.).
 * Content animates in with durations up to 600ms + 400ms delay.
 */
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
 * Seeds only the_journey_begins achievement so the Settings button is visible.
 * Does not touch page-sockets or inventory – the unlock flow must provide
 * items and empty sockets for socket toggle tests.
 */
export async function seedSettingsButtonAchievement(page: Page) {
  await page.addInitScript(
    (achievement: { id: string; title: string; description: string; collectedDate: string; icon: string }) => {
      const achievementStorage = {
        state: {
          achievements: [achievement],
          loadingAchievements: false,
          achievementsLookup: null,
          toast: { open: false, title: "", message: "" },
        },
        version: 1,
      };
      localStorage.setItem("achievement-storage", JSON.stringify(achievementStorage));
    },
    THE_JOURNEY_BEGINS_ACHIEVEMENT
  );
}

/**
 * Seeds localStorage so the user can view the Inventory and Settings modals.
 * The satchel icon appears when the user has "the_journey_begins" achievement
 * OR when any game mode is active. We seed both for reliability.
 *
 * Also intercepts /api/get-achievements so loadAchievements() doesn't overwrite
 * seeded achievements with empty server data. Intercepts /api/get-user-state and
 * /api/save-user-state so loadUserState() and sync don't hit real Netlify.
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

  await page.addInitScript(() => {
    // User store: consistent username so loadAchievements fetches for the right user
    const userStorage = { state: { username: "test-user" } };
    localStorage.setItem("user-storage", JSON.stringify(userStorage));

    // Achievement store: the_journey_begins unlocks Inventory + Settings icons
    const achievementStorage = {
      state: {
        achievements: [
          {
            id: "the_journey_begins",
            title: "The Journey Begins",
            description: "Find the start of the journey",
            collectedDate: new Date().toISOString(),
            icon: "compass",
          },
        ],
        loadingAchievements: false,
        username: "test-user",
        achievementsLookup: null,
        toast: { open: false, title: "", message: "" },
      },
      version: 1,
    };
    localStorage.setItem("achievement-storage", JSON.stringify(achievementStorage));

    // Game mode store: active mode also shows Inventory (belt-and-suspenders)
    const gameModeStorage = {
      state: {
        allGameModesActive: false,
        activeGameModes: { about: true, work: false, writing: false, contact: false },
        cursor: "default",
      },
      version: 1,
    };
    localStorage.setItem("game-mode-storage", JSON.stringify(gameModeStorage));

    // Page-sockets is source of truth for game mode. Sync overwrites game-mode on rehydration.
    // about: true shows satchel when achievement persist fails.
    const pageSocketsStorage = {
      state: { placedItems: { about: "scroll" } },
      version: 1,
    };
    localStorage.setItem("page-sockets-storage", JSON.stringify(pageSocketsStorage));
  });
}

/**
 * Seeds localStorage with page items (Rolled Scroll, Gilded Spade, Raven's Quill, Red Signet)
 * so the user can test placing items in sockets in the Settings modal.
 *
 * Must run after seedUserWithInventoryAccess so page-sockets-storage
 * (empty placedItems) overwrites the about:placed state from that seed.
 * Uses a single addInitScript to avoid non-deterministic ordering.
 */
export async function seedUserWithPageItems(page: Page) {
  await page.addInitScript(() => {
    // Inventory: all four page items available
    const inventoryStorage = {
      state: {
        items: ["scroll", "shovel", "quill", "signet"],
      },
      version: 1,
    };
    localStorage.setItem("inventory-storage", JSON.stringify(inventoryStorage));

    // Page sockets: none placed (overwrites seedUserWithInventoryAccess)
    const pageSocketsStorage = {
      state: { placedItems: {} },
      version: 1,
    };
    localStorage.setItem("page-sockets-storage", JSON.stringify(pageSocketsStorage));
  });
}

/**
 * Unlocks all four page items (Rolled Scroll, Gilded Spade, Raven's Quill, Red Signet) by performing
 * the actual gameplay actions. Requires Sanity content (about, journey, case studies, articles).
 *
 * Flow:
 * 1. /about: call lore() and yes() → note, the_journey_begins, Journey Satchel
 * 2. /eryndor?code=true: visit to get TEXT SELECT cursor, click book → code snippet + key
 * 3. /eryndor: enter code in form → Rolled Scroll
 * 4. /work: get all_work_no_play, then /work/e2e-case-study → Gilded Spade
 * 5. /writing: get writers_block, view 1 article → Raven's Quill
 * 6. /contact: submit form successfully → signet
 */
export async function unlockPageItemsViaGameplay(page: Page) {
  // Clear username so loadAchievements returns early and doesn't overwrite achievements we earn
  await page.addInitScript(() => {
    localStorage.setItem("user-storage", JSON.stringify({ state: { username: "" }, version: 1 }));
  });

  // Intercept achievements API so loadAchievements doesn't overwrite (belt-and-suspenders)
  await page.route("**/api/get-achievements*", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ achievements: [] }),
    });
  });
  await page.route("**/api/get-user-state*", async (route) => {
    await route.fulfill({ status: 404 });
  });
  await page.route("**/api/save-user-state*", async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
  });

  // 1. About: lore() + yes() → note, the_journey_begins, Journey Satchel
  await page.goto("/about", { timeout: 60000 });
  await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 30000 });
  await waitForAnimations(page, 500);
  await page.evaluate(() => {
    if (typeof window.lore === "function") {
      window.lore();
      if (typeof window.yes === "function") window.yes();
    }
  });
  await waitForAnimations(page, 300);

  // 2. Journey: visit with code=true to get cursor, click book for code snippet + key
  await page.goto("/eryndor?code=true", { timeout: 60000 });
  await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 30000 });
  await waitForAnimations(page, 500);
  const bookButton = page.getByRole("button", {
    name: /linking book|select text from the book/i,
  });
  await expect(bookButton).toBeVisible({ timeout: 5000 });
  await bookButton.click();
  await waitForAnimations(page, 300);

  // 3. Journey: enter code in form (awards scroll)
  const codeInputs = page.locator('form input[type="text"]');
  await expect(codeInputs.first()).toBeVisible({ timeout: 5000 });
  await codeInputs.nth(0).fill("6");
  await codeInputs.nth(1).fill("3");
  await codeInputs.nth(2).fill("7");
  await codeInputs.nth(3).fill("4");
  await waitForAnimations(page, 500);
  await page.waitForFunction(
    () => {
      const inv = localStorage.getItem("inventory-storage");
      if (!inv) return false;
      const items = JSON.parse(inv)?.state?.items ?? [];
      return items.includes("key") && items.includes("scroll");
    },
    { timeout: 10000 }
  );

  // 4. Work: visit /work then case study for shovel (Work adds all_work_no_play; CaseStudy adds shovel)
  await page.goto("/work", { timeout: 60000 });
  await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 30000 });
  await waitForAnimations(page, 500);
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
  await page.goto("/work/e2e-case-study", { timeout: 60000 });
  await expect(page.locator(".contentBody")).toBeVisible({ timeout: 10000 });
  await waitForAnimations(page, 500);
  await page.waitForFunction(
    () => {
      const inv = localStorage.getItem("inventory-storage");
      if (!inv) return false;
      return (JSON.parse(inv)?.state?.items ?? []).includes("shovel");
    },
    { timeout: 10000 }
  );

  // 5. Writing: visit and click all article cards for quill (prevent new-tab nav)
  await page.goto("/writing", { timeout: 60000 });
  await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 30000 });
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
  await page.waitForFunction(
    () => {
      const inv = localStorage.getItem("inventory-storage");
      if (!inv) return false;
      return (JSON.parse(inv)?.state?.items ?? []).includes("quill");
    },
    { timeout: 10000 }
  );

  // 6. Contact: submit form for signet (mock POST to avoid real submission)
  await page.route("**/", async (route) => {
    const request = route.request();
    if (request.method() === "POST" && new URL(request.url()).pathname === "/") {
      await route.fulfill({ status: 200 });
    } else {
      await route.continue();
    }
  });
  await page.goto("/contact", { timeout: 60000 });
  await expect(page.locator(contentVisibleSelector)).toBeVisible({ timeout: 30000 });
  await waitForAnimations(page, 500);
  await page.getByLabel(/name/i).first().fill("Test User");
  await page.getByLabel(/email/i).first().fill("test@example.com");
  await page.getByLabel(/message/i).first().fill("Test message");
  await page.getByRole("button", { name: /send|submit/i }).first().click();
  await waitForAnimations(page, 1000);
  await page.waitForFunction(
    () => {
      const inv = localStorage.getItem("inventory-storage");
      if (!inv) return false;
      return (JSON.parse(inv)?.state?.items ?? []).includes("signet");
    },
    { timeout: 10000 }
  );

  // Return to home for socket tests
  await page.goto("/", { timeout: 60000 });
  await expect(page.locator('a[href="/about"]')).toBeVisible({ timeout: 10000 });
  await waitForAnimations(page, 500);
}

/**
 * Seeds both inventory access AND page items in one init script.
 * Use for Settings modal socket tests to guarantee correct ordering
 * (page items + empty sockets must overwrite page-sockets from inventory seed).
 *
 * @deprecated Prefer unlockPageItemsViaGameplay for tests that can run with Sanity.
 */
export async function seedUserWithInventoryAndPageItems(page: Page) {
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

  await page.addInitScript(() => {
    const userStorage = { state: { username: "test-user" } };
    localStorage.setItem("user-storage", JSON.stringify(userStorage));

    const achievementStorage = {
      state: {
        achievements: [
          {
            id: "the_journey_begins",
            title: "The Journey Begins",
            description: "Find the start of the journey",
            collectedDate: new Date().toISOString(),
            icon: "compass",
          },
        ],
        loadingAchievements: false,
        username: "test-user",
        achievementsLookup: null,
        toast: { open: false, title: "", message: "" },
      },
      version: 1,
    };
    localStorage.setItem("achievement-storage", JSON.stringify(achievementStorage));

    const gameModeStorage = {
      state: {
        allGameModesActive: false,
        activeGameModes: { about: false, work: false, writing: false, contact: false },
        cursor: "default",
      },
      version: 1,
    };
    localStorage.setItem("game-mode-storage", JSON.stringify(gameModeStorage));

    // Inventory: all four page items
    const inventoryStorage = {
      state: {
        items: ["scroll", "shovel", "quill", "signet"],
      },
      version: 1,
    };
    localStorage.setItem("inventory-storage", JSON.stringify(inventoryStorage));

    // Page sockets: none placed (all show Place buttons)
    const pageSocketsStorage = {
      state: { placedItems: {} },
      version: 1,
    };
    localStorage.setItem("page-sockets-storage", JSON.stringify(pageSocketsStorage));
  });
}
