import { test, expect } from "@playwright/test";

test.describe("Blog", () => {
  test("index lists posts with details", async ({ page }) => {
    const response = await page.goto("/blog");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Blog/);

    await expect(
      page.getByRole("heading", { name: "Blog", level: 1 })
    ).toBeVisible();

    const post = page.getByRole("article").filter({ hasText: "Hello, World" });
    await expect(
      post.getByRole("link", { name: "Hello, World" })
    ).toHaveAttribute("href", "/blog/hello-world");
    await expect(post.getByText(/min read/)).toBeVisible();
    await expect(post.getByText(/kicking off the blog/i)).toBeVisible();
  });

  test("post page renders MDX with GFM and highlighting", async ({ page }) => {
    await page.goto("/blog");
    await page.getByRole("link", { name: "Hello, World" }).click();
    await expect(page).toHaveURL(/\/blog\/hello-world$/);

    await expect(
      page.getByRole("heading", { name: "Hello, World", level: 1 })
    ).toBeVisible();
    await expect(page.getByText(/min read/)).toBeVisible();

    // GFM table
    await expect(page.locator("article table")).toBeVisible();
    // Syntax highlighting
    await expect(page.locator("article pre code.hljs")).toBeVisible();
    // Frontmatter is not rendered as body text
    await expect(page.getByText(/^summary:/)).toHaveCount(0);
  });

  test("unknown post returns 404", async ({ page }) => {
    const response = await page.goto("/blog/does-not-exist");
    expect(response?.status()).toBe(404);
  });
});
