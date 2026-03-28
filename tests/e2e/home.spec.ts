import { expect, test } from "@playwright/test";

test("home page renders key launch surfaces", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Design a Boutique hospitality concept"
  );
  await expect(page.getByTestId("home-hero-composer")).toContainText("Prompt");
  await expect(page.getByTestId("home-canvas-preview")).toBeVisible();
  await expect(page.getByTestId("home-feature-grid")).toBeVisible();
});
