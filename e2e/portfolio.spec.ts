import { test, expect } from "@playwright/test";

test.describe("Portfolio", () => {
  test("page lists project cards", async ({ page }) => {
    const response = await page.goto("/portfolio");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Portfolio/);

    await expect(
      page.getByRole("heading", { name: "Portfolio", level: 1 })
    ).toBeVisible();

    const card = page
      .getByRole("article")
      .filter({ has: page.getByRole("heading", { name: "pktx" }) });
    await expect(card).toBeVisible();
    await expect(
      card.getByRole("list", { name: "Technologies" }).getByText("FastAPI")
    ).toBeVisible();

    const source = card.getByRole("link", { name: "Source" });
    await expect(source).toHaveAttribute(
      "href",
      "https://github.com/elnaterator/pktx"
    );
    await expect(source).toHaveAttribute("target", "_blank");
    await expect(source).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("home CTA navigates to portfolio", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "View Portfolio" }).click();
    await expect(page).toHaveURL(/\/portfolio$/);
    await expect(
      page.getByRole("heading", { name: "Portfolio", level: 1 })
    ).toBeVisible();
  });
});
