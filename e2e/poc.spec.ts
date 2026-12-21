import { test, expect } from "@playwright/test";

test.describe("POCs", () => {
  test("page renders heading and experiments or empty state", async ({
    page,
  }) => {
    const response = await page.goto("/poc");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/POCs/);

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: "Proofs of Concept", level: 1 })
    ).toBeVisible();

    const cards = main.getByRole("article");
    if ((await cards.count()) === 0) {
      await expect(main.getByText("No experiments yet.")).toBeVisible();
    } else {
      await expect(cards.first().getByRole("heading")).toBeVisible();
    }
  });

  test("header link navigates to POCs", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "POCs" })
      .first()
      .click();
    await expect(page).toHaveURL(/\/poc$/);
    await expect(
      page.getByRole("heading", { name: "Proofs of Concept", level: 1 })
    ).toBeVisible();
  });
});
