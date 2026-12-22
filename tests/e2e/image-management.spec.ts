import { test, expect } from "@playwright/test";

const sampleImage = "public/stitch-assets/hf_01_flagship_storefront_homepage/images/image_1.png";
const sampleImageTwo = "public/stitch-assets/hf_02_product_listing_collection/images/image_2.png";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

async function adminLogin(page: import("@playwright/test").Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Admin email").fill("admin@seamora.pk");
  await page.locator("#admin-password").fill("admin123");
  await page.getByRole("button", { name: "Sign In" }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test("1 approved photograph upload previews and supports one primary image", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.locator("input[type=file][multiple]").setInputFiles(sampleImage);
  await expect(page.locator("img[alt*='image_1']")).toBeVisible();
  await expect(page.getByText("Primary", { exact: true })).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/image-upload-interface.png", fullPage: true });
});

test("2 multiple uploads support primary, reorder and remove", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.locator("input[type=file][multiple]").setInputFiles([sampleImage, sampleImageTwo]);
  await expect(page.locator("img[alt*='image_1']")).toBeVisible();
  await expect(page.locator("img[alt*='image_2']")).toBeVisible();
  await expect(page.getByText("2/4")).toBeVisible();
  await page.getByRole("button", { name: "Set image 2 as primary" }).click();
  await expect(page.getByText("Primary", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Move 1 right" }).click();
  await page.getByRole("button", { name: "Remove image 1" }).click();
  await expect(page.getByText("1/4")).toBeVisible();
});

test("3 replace a selected photograph", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.locator("input[type=file][multiple]").setInputFiles(sampleImage);
  await page.getByRole("button", { name: "Replace", exact: true }).click();
  await page.locator("input[type=file]:not([multiple])").setInputFiles(sampleImageTwo);
  await expect(page.getByText("1/4")).toBeVisible();
  await expect(page.locator("img[alt*='image_2']")).toBeVisible();
});

test("4 invalid file type is rejected", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.locator("input[type=file][multiple]").setInputFiles({
    name: "not-an-image.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not an image"),
  });
  await expect(page.getByText(/Unsupported file type/)).toBeVisible();
});

test("5 oversized file is rejected", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.locator("input[type=file][multiple]").setInputFiles({
    name: "oversized.png",
    mimeType: "image/png",
    buffer: Buffer.alloc(5 * 1024 * 1024 + 1),
  });
  await expect(page.getByText("This image exceeds the 5 MB maximum file size.", { exact: true })).toBeVisible();
});

test("6 create and publish uploaded product and verify storefront and refresh", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.getByLabel("Product name").fill("Testura Uploaded Co-ord");
  await page.getByLabel("Description").fill("A loose full-length modest co-ord with a closed neckline.");
  await page.getByLabel("SKU").fill("SE-TST-UPL-001");
  await page.getByLabel("Slug").fill("testura-uploaded-co-ord");
  await page.getByLabel("Price (PKR)").fill("14500");
  await page.getByLabel("Variant inventory").fill("4");
  await page.locator("input[type=file][multiple]").setInputFiles(sampleImage);
  await expect(page.locator("img[alt*='image_1']")).toBeVisible();
  await page.getByLabel("Publication status").selectOption("published");
  await page.getByRole("button", { name: "Save Product" }).click();
  await expect(page).toHaveURL(/\/admin\/products$/);

  await page.goto("/collections");
  await page.getByRole("button", { name: "Load More" }).click();
  await page.getByRole("button", { name: "Load More" }).click();
  await expect(page.getByRole("heading", { name: "Testura Uploaded Co-ord" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Load More" }).click();
  await page.getByRole("button", { name: "Load More" }).click();
  await expect(page.getByRole("heading", { name: "Testura Uploaded Co-ord" })).toBeVisible();
  await page.goto("/products/testura-uploaded-co-ord");
  await expect(page.getByRole("heading", { name: "Testura Uploaded Co-ord" })).toBeVisible();
  await expect(page.locator("img").first()).toBeVisible();
  await page.screenshot({ path: "docs/evidence/validation/uploaded-product-published.png", fullPage: true });
});

test("7 edit uploaded product and change its primary or replacement image", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.getByLabel("Product name").fill("Editura Image Co-ord");
  await page.getByLabel("Description").fill("A loose full-length modest edit product.");
  await page.getByLabel("SKU").fill("SE-TST-EDIT-001");
  await page.getByLabel("Slug").fill("editura-image-co-ord");
  await page.getByLabel("Price (PKR)").fill("13500");
  await page.getByLabel("Variant inventory").fill("3");
  await page.locator("input[type=file][multiple]").setInputFiles([sampleImage, sampleImageTwo]);
  await expect(page.locator("img[alt*='image_1']")).toBeVisible();
  await expect(page.locator("img[alt*='image_2']")).toBeVisible();
  await page.getByLabel("Publication status").selectOption("published");
  await page.getByRole("button", { name: "Save Product" }).click();

  await page.goto("/admin/products");
  await page.getByRole("row").filter({ hasText: "Editura Image Co-ord" }).getByRole("link", { name: "Edit" }).click();
  await page.getByRole("button", { name: "Set image 2 as primary" }).click();
  await page.getByRole("button", { name: "Save Product" }).click();
  await expect(page.getByText("Product changes saved.")).toBeVisible();
  await page.goto("/products/editura-image-co-ord");
  await expect(page.locator("img").first()).toBeVisible();
});

test("8 storage failure does not corrupt existing product", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/p-amara/edit");
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    };
  });

  await page.getByLabel("Product name").fill("Must Not Persist");
  await page.getByRole("button", { name: "Save Product" }).click();
  await expect(page.getByText(/storage is unavailable or full/i)).toBeVisible();
  await page.goto("/collections");
  await expect(page.getByRole("heading", { name: "Amara Linen Co-ord" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Must Not Persist" })).toHaveCount(0);
});

test("9 selecting an existing approved catalog image works as an alternative", async ({ page }) => {
  await adminLogin(page);
  await page.goto("/admin/products/new");
  await page.getByRole("button", { name: "Select approved catalog image image_3.png" }).click();
  await expect(page.getByText("1/4")).toBeVisible();
  await expect(page.locator("article").filter({ hasText: "Primary" }).getByAltText("Approved charcoal modest fashion photograph")).toBeVisible();
});
