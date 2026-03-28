import { expect, test } from "@playwright/test";

test("canvas session persists thread messages across reload", async ({ page }) => {
  const message = `Phase 4 persistence check ${Date.now()}`;

  await page.goto("/canvas");
  await expect(page.getByTestId("canvas-shell")).toBeVisible();

  await page.getByLabel("Message StudioNomad").fill(message);
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByText(message)).toBeVisible();

  await page.reload();
  await expect(page.getByText(message)).toBeVisible();
  await expect(page).toHaveURL(/session=/);
});
