import { expect, test } from "@playwright/test";

for (const [label, path] of [
  ["Work", "/work"],
  ["Experience", "/experience"],
  ["About", "/about"],
] as const) {
  test(`the ${label} page opens from the main menu`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`${path}/?$`));
    await expect(page.getByRole("heading", { level: 1, name: label })).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(`^${label} \\| Ryan Canfield`));
  });
}

test("an unknown case study shows the not found page", async ({ page }) => {
  const response = await page.goto("/work/not-a-real-study");
  expect(response?.status()).toBe(404);
});
