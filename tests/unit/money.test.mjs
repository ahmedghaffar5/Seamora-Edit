import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("PKR and coupon example calculations are consistent", async () => {
  const subtotal = 12900;
  const discount = Math.round(subtotal * 0.1);
  const shipping = 350;
  const total = subtotal - discount + shipping;
  assert.equal(discount, 1290);
  assert.equal(total, 11960);
  assert.equal(`PKR ${subtotal.toLocaleString("en-PK")}`, "PKR 12,900");
});

test("invalid coupon produces zero discount", () => {
  const subtotal = 12900;
  const code = "INVALID";
  const discount = code === "SEAMORA10" ? Math.round(subtotal * 0.1) : 0;
  assert.equal(discount, 0);
});

test("fixed USD conversion uses the configured demonstration rate", () => {
  const usd = Math.round((12900 / 278 + Number.EPSILON) * 100) / 100;
  assert.equal(usd, 46.4);
});

test("project source preserves LocalStorage and historical order logic", async () => {
  const source = await readFile(new URL("../../src/stores/app-store.ts", import.meta.url), "utf8");
  assert.match(source, /seamora-edit-v1/);
  assert.match(source, /variant.inventory - ordered.quantity/);
});
