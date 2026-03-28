import { expect, test } from "@playwright/test";

test("canvas shell renders workspace structure", async ({ page }) => {
  await page.goto("/canvas");

  await expect(page.getByTestId("canvas-shell")).toBeVisible();
  await expect(page.getByTestId("canvas-viewport")).toBeVisible();
  await expect(page.getByTestId("canvas-thread-panel")).toBeVisible();
  await expect(page.getByTestId("canvas-composer")).toBeVisible();
  await expect(page.getByTestId("canvas-selection-bar")).toContainText("Direction B");
});
