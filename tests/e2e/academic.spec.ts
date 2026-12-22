import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test("1 homepage navigation and storefront load", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Where Elegance Becomes Everyday." })).toBeVisible();
  await page.screenshot({ path: `docs/evidence/${test.info().project.name}/homepage.png`, fullPage: true });
});

test("2 collection search and category filtering", async ({ page }) => {
  await page.goto("/collections");
  await page.getByRole("button", { name: "Eastern" }).click();
  await expect(page.getByText("3 pieces")).toBeVisible();
  await page.getByRole("button", { name: "All" }).click();
  await expect(page.getByText("8 pieces")).toBeVisible();
});

test("2b Eastern URL state refresh and browser history", async ({ page }) => {
  await page.goto("/collections?category=Eastern");
  await expect(page.getByRole("button", { name: "Eastern", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "All", exact: true })).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByText("3 pieces")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Eastern", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Western", exact: true }).click();
  await expect(page).toHaveURL(/category=Western/);
  await expect(page.getByText("2 pieces")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("button", { name: "Eastern", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("2c quick view, advanced filters and clear filters", async ({ page }) => {
  await page.goto("/collections");
  await page.getByLabel("Size").selectOption("M");
  await expect(page.getByText("pieces")).toBeVisible();
  await page.getByRole("button", { name: "Clear Filters" }).click();
  await expect(page).toHaveURL(/\/collections$/);
  await page.goto("/collections");
  await page.getByRole("button", { name: "Quick view" }).first().click();
  await expect(page.getByRole("dialog", { name: /Quick view/ })).toBeVisible();
  await page.getByRole("button", { name: "Close quick view" }).click();
});

test("2d account profile and saved address persistence", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("demo@seamora.pk");
  await page.locator("#login-password").fill("demo123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page).toHaveURL(/\/account$/);
  await page.getByLabel("Full name").fill("Ayesha Updated");
  await page.getByRole("button", { name: "Save Profile" }).click();
  await expect(page.getByText("Profile updated.")).toBeVisible();
  await page.getByLabel("Address").fill("Updated House 12");
  await page.getByRole("button", { name: "Save Address" }).click();
  await expect(page.getByText("Address saved.")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Ayesha Updated")).toBeVisible();
});

test("2e empty registration validation evidence", async ({ page }) => {
  await page.goto("/register");
  await page.getByRole("button", { name: "Create Demonstration Account" }).click();
  await expect(page.getByText("Enter your name, a valid email and at least 6 password characters.")).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/empty-registration.png", fullPage: true });
});

test("2f invalid customer email evidence", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Ayesha Khan");
  await page.getByLabel("Email").fill("invalid-email");
  await page.locator("#register-password").fill("demo123");
  await page.getByRole("button", { name: "Create Demonstration Account" }).click();
  await expect(page.getByText("Enter your name, a valid email and at least 6 password characters.")).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/invalid-email.png", fullPage: true });
});

test("3 missing size requires validation", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await page.getByRole("button", { name: "Add to Bag" }).click();
  await expect(page.getByText("Please select a size.")).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/missing-size.png", fullPage: true });
});

test("4 wishlist persists after reload", async ({ page }) => {
  await page.goto("/collections");
  await page.getByRole("button", { name: "Add Amara Linen Co-ord to wishlist" }).click();
  await page.reload();
  await page.goto("/wishlist");
  await expect(page.getByRole("heading", { name: "Amara Linen Co-ord" })).toBeVisible();
});

test("5 bag quantity and coupon feedback", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "Add to Bag" }).click();
  await page.goto("/bag");
  await page.getByLabel("Coupon code").fill("INVALID");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("This coupon is invalid.")).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/invalid-coupon.png", fullPage: true });
  await page.getByLabel("Coupon code").fill("SEAMORA10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("SEAMORA10 applied: 10% discount.")).toBeVisible();
});

test("6 checkout validation and order creation", async ({ page }) => {
  await page.goto("/products/amara-linen-co-ord");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "Add to Bag" }).click();
  await page.goto("/checkout");
  await page.getByRole("button", { name: "Place Demonstration Order" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/incomplete-checkout.png", fullPage: true });
  await page.getByLabel("Full name").fill("Ayesha Khan");
  await page.getByLabel("Email").fill("demo@seamora.pk");
  await page.getByLabel("Phone").fill("+92 300 1234567");
  await page.getByLabel("Address").fill("House 12, Model Town");
  await page.getByLabel("City").fill("Lahore");
  await page.getByLabel("Province").fill("Punjab");
  await page.getByLabel("Postal code").fill("54000");
  await page.getByRole("button", { name: "Place Demonstration Order" }).click();
  await expect(page).toHaveURL(/order-confirmation/);
  await page.screenshot({ path: "docs/evidence/validation/successful-checkout.png", fullPage: true });
});

test("7 admin login and product management", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("admin@seamora.pk");
  await page.locator("#admin-password").fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await page.goto("/admin/products");
  await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
});

test("8 admin order status reflects in tracking", async ({ page }) => {
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("admin@seamora.pk");
  await page.locator("#admin-password").fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.goto("/admin/orders/order-1001");
  await page.waitForTimeout(500);
  await page.getByLabel("Fulfillment status").selectOption("Shipped");
  await page.getByRole("button", { name: "Update Status" }).click();
  await page.goto("/track-order");
  await page.getByLabel("Order reference").fill("SE-1001");
  await page.getByRole("button", { name: "Track" }).click();
  await expect(page.getByRole("heading", { name: "Shipped" })).toBeVisible();
});
