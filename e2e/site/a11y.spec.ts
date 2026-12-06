import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/work",
  "/experience",
  "/writing",
  "/contact",
  "/contact/thanks",
];

for (const scheme of ["light", "dark"] as const) {
  test.describe(`Accessibility in ${scheme} mode`, () => {
    // Scroll reveals start faded; measure contrast with every element at rest.
    test.use({ colorScheme: scheme });

    for (const path of PAGES) {
      test(`${path} has no serious or critical problems`, async ({ page }) => {
        await page.emulateMedia({
          colorScheme: scheme,
          reducedMotion: "reduce",
        });
        await page.goto(path);
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        const serious = results.violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map(
            (v) =>
              `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
          );
        expect(serious).toEqual([]);
      });
    }
  });
}

test("reduced motion shows every section at full strength", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const opacities = await page
    .locator(".reveal")
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
  expect(new Set(opacities)).toEqual(new Set(["1"]));
});
