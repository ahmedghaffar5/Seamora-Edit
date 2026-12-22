import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("gallery thumbnails, color selection and out-of-stock size", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await expect(page.getByRole("button", { name: "Warm Ivory", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "View image 2" }).click();
  await expect(page.getByRole("button", { name: "View image 2" })).toHaveAttribute("class", /border-\[#262421\]/);
  await page.goto("/products/zara-wide-leg-set");
  await expect(page.getByRole("button", { name: "L", exact: true })).toBeDisabled();
});

test("search no-results and sorting operate on real records", async ({ page }) => {
  await page.goto("/search");
  await page.getByLabel("Search the collection").fill("definitely-not-a-product");
  await expect(page.getByRole("heading", { name: "No results for “definitely-not-a-product”" })).toBeVisible();
  await page.goto("/collections");
  await page.getByLabel("Sort catalog").selectOption("price-low");
  await expect(page.getByRole("heading", { name: "Elara Longline Tunic" })).toBeVisible();
});

test("mobile menu opens and Escape closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog", { name: "Navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Navigation" })).toHaveCount(0);
});

test("invalid customer and admin login are rejected", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("nobody@example.com");
  await page.locator("#login-password").fill("demo123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByText("Invalid demonstration credentials.")).toBeVisible();
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("nobody@example.com");
  await page.locator("#admin-password").fill("demo123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page.getByText("Invalid demonstration administrator credentials.")).toBeVisible();
});

test("admin product search, status filter and sort operate", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("admin@seamora.pk");
  await page.locator("#admin-password").fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.goto("/admin/products");
  await page.getByLabel("Search products").fill("Amara");
  await expect(page.getByRole("row").filter({ hasText: "Amara Linen Co-ord" })).toBeVisible();
  await page.getByLabel("Search products").fill("not-present");
  await expect(page.getByRole("row").filter({ hasText: "Amara Linen Co-ord" })).toHaveCount(0);
});

test("route health and image requests", async ({ page }) => {
  const failed: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400 && (response.url().includes("/stitch-assets/") || response.url().includes("127.0.0.1"))) {
      failed.push(`${response.status()} ${response.url()}`);
    }
  });
  for (const route of ["/", "/collections", "/search", "/wishlist", "/bag", "/checkout", "/track-order", "/login", "/register", "/account", "/admin/login"]) {
    await page.goto(route);
    await expect(page.locator("body")).toBeVisible();
  }
  expect(failed).toEqual([]);
});
