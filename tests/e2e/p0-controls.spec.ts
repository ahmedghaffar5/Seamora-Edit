import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("P0 wishlist card and badge synchronize", async ({ page }) => {
  await page.goto("/collections");
  const button = page.getByRole("button", { name: "Add Amara Linen Co-ord to wishlist" });
  await button.click();
  await expect(page.getByRole("button", { name: "Remove Amara Linen Co-ord from wishlist" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Remove Amara Linen Co-ord from wishlist" })).toBeVisible();
  await page.goto("/wishlist");
  await expect(page.getByRole("heading", { name: "Amara Linen Co-ord" })).toBeVisible();
  await page.getByRole("button", { name: "Remove Amara Linen Co-ord from wishlist" }).click();
  await expect(page.getByRole("heading", { name: "Your wishlist is empty" })).toBeVisible();
});

test("P0 product quantity increment decrement and bag totals", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "Increase quantity" }).click();
  await expect(page.locator("#quantity")).toHaveText("2");
  await page.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(page.locator("#quantity")).toHaveText("1");
  await page.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(page.locator("#quantity")).toHaveText("1");
  for (let index = 0; index < 8; index++) {
    await page.getByRole("button", { name: "Increase quantity" }).click();
  }
  await expect(page.locator("#quantity")).toHaveText("8");
  await page.getByRole("button", { name: "Add to Bag" }).click();
  await page.goto("/bag");
  await expect(page.locator("body")).toContainText("PKR 103,200");
});

test("P0 load more reveals remaining published records once", async ({ page }) => {
  await page.goto("/collections");
  await expect(page.locator("article")).toHaveCount(4);
  await page.getByRole("button", { name: "Load More" }).click();
  await expect(page.locator("article")).toHaveCount(8);
  await expect(page.getByRole("button", { name: "Load More" })).toHaveCount(0);
});

test("P0 combined filters and clear filters", async ({ page }) => {
  await page.goto("/collections");
  await page.getByLabel("Category").selectOption("Eastern").catch(() => {});
  await page.getByRole("button", { name: "Eastern", exact: true }).click();
  await page.getByLabel("Size").selectOption("M");
  await expect(page.getByText("3 pieces")).toBeVisible();
  await page.getByLabel("Price").selectOption("Over 20k");
  await expect(page.getByText("1 pieces")).toBeVisible();
  await page.getByRole("button", { name: "Clear Filters" }).click();
  await expect(page).toHaveURL(/\/collections$/);
  await expect(page.getByText("8 pieces")).toBeVisible();
});

test("P0 wishlist move to bag and remove", async ({ page }) => {
  await page.goto("/collections");
  await page.getByRole("button", { name: "Add Amara Linen Co-ord to wishlist" }).click();
  await page.goto("/wishlist");
  await page.getByRole("button", { name: "Move to Bag" }).click();
  await expect(page.getByText("Amara Linen Co-ord moved to bag.", { exact: true })).toBeVisible();
  await page.goto("/bag");
  await expect(page.locator("body")).toContainText("Amara Linen Co-ord");
  await page.goto("/wishlist");
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Your wishlist is empty" })).toBeVisible();
});

test("P0 valid coupon removal restores total", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "Add to Bag" }).click();
  await page.goto("/bag");
  await page.getByLabel("Coupon code").fill("SEAMORA10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.locator("body")).toContainText("PKR 11,960");
  await page.getByRole("button", { name: "Remove Coupon" }).click();
  await expect(page.locator("body")).toContainText("PKR 13,250");
});

test("P0 password visibility works on login", async ({ page }) => {
  await page.goto("/login");
  await page.locator("#login-password").fill("demo123");
  await expect(page.locator("#login-password")).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(page.locator("#login-password")).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(page.locator("#login-password")).toHaveAttribute("type", "password");
});

test("P0 admin archive removes product from storefront", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("admin@seamora.pk");
  await page.locator("#admin-password").fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.goto("/admin/products");
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("row").filter({ hasText: "Amara Linen Co-ord" }).getByRole("button", { name: "Archive" }).click();
  await page.goto("/collections");
  await expect(page.getByText("Amara Linen Co-ord")).toHaveCount(0);
});
