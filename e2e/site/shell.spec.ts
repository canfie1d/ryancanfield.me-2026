import { test, expect } from "@playwright/test";

test.describe("Portfolio shell", () => {
  test("shows who Ryan is, with page metadata", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Senior software engineer building agentic systems/,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Ryan Canfield" }),
    ).toBeVisible();
    await expect(page).toHaveTitle(/Senior software engineer/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://ryancanfield.me",
    );
  });

  test("links to the playground only from the footer", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href^="/play"]')).toHaveCount(1);
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Playground" })
      .click();
    await expect(page).toHaveURL("/play");
  });

  test("loads no game code or game styles", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto("/", { waitUntil: "networkidle" });
    const game = requests.filter((url) =>
      /\/src\/(stores|providers|contexts|pages)\//.test(url),
    );
    expect(game).toEqual([]);
    const styles = await page
      .locator('link[rel="stylesheet"]')
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );
    expect(styles.filter((href) => href.includes("globals"))).toEqual([]);
  });

  test("remembers the chosen theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Switch light or dark mode" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("follows the system theme when nothing is chosen", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(26, 31, 37)",
    );
  });

  for (const path of [
    "/the-scroll",
    "/the-guild",
    "/the-codex",
    "/the-signet",
    "/eryndor",
    "/6374",
  ]) {
    test(`sends the old game link ${path} to the playground`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(page).toHaveURL(`/play${path}`);
    });
  }

  test("shows a plain message for unknown pages", async ({ page }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
  });
});

test.describe("Portfolio without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("is fully readable", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Senior software engineer/ }),
    ).toBeVisible();
    await expect(page.getByText("Seattle, or remote in the US.")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Client work" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Personal projects" }),
    ).toBeVisible();
  });
});
