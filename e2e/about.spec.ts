import { test, expect } from "@playwright/test";

test.describe("About", () => {
  test("page shows bio and contact links", async ({ page }) => {
    const response = await page.goto("/about");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/About/);

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { name: "About", level: 1 })
    ).toBeVisible();
    await expect(
      main.getByText("Staff Software Engineer at Experian")
    ).toBeVisible();

    const contact = main.getByRole("list", { name: "Contact" });
    const github = contact.getByRole("link", { name: "GitHub" });
    await expect(github).toHaveAttribute(
      "href",
      "https://github.com/elnaterator"
    );
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const email = contact.getByRole("link", { name: "Email" });
    await expect(email).toHaveAttribute("href", /^mailto:/);
    await expect(email).not.toHaveAttribute("target", "_blank");
  });

  test("header link navigates to about", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "About" })
      .first()
      .click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole("heading", { name: "About", level: 1 })
    ).toBeVisible();
  });
});
