import { expect, test } from "@playwright/test";

test("workspace redirects to canvas", async ({ page }) => {
  await page.goto("/workspace");
  await expect(page).toHaveURL(/\/canvas$/);
});

test("home redirects to root", async ({ page }) => {
  await page.goto("/home");
  await expect(page).toHaveURL(/\/$/);
});
