import { expect, test } from "@playwright/test";

for (const [label, path] of [
  ["Work", "/work"],
  ["Experience", "/experience"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const) {
  test(`the ${label} page opens from the main menu`, async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: label })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}/?$`));
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: label === "Contact" ? "Get in touch" : label,
      }),
    ).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(`^${label} \\| Ryan Canfield`));
  });
}

test("an unknown case study shows the not found page", async ({ page }) => {
  const response = await page.goto("/work/not-a-real-study");
  expect(response?.status()).toBe(404);
});

test("the contact form has labelled fields and posts without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/contact");
  for (const name of [
    "Name",
    "Email",
    "Company (optional)",
    "What’s it about?",
    "Message",
  ]) {
    await expect(page.getByLabel(name)).toBeVisible();
  }
  const form = page.locator('form[name="contact"]');
  await expect(form).toHaveAttribute("method", "post");
  await expect(form).toHaveAttribute("action", "/contact/thanks");
  await context.close();
});

test("Get in touch goes to the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Get in touch" }).first().click();
  await expect(page).toHaveURL(/\/contact\/?$/);
});

test("the resume link points to the PDF", async ({ page }) => {
  await page.goto("/");
  const link = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "Resume" });
  await expect(link).toHaveAttribute("href", /cdn\.sanity\.io\/files\/.+\.pdf/);
});
