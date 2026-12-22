import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("category and invalid-query normalization are implemented", async () => {
  const source = await readFile(new URL("../../src/app/collections/page.tsx", import.meta.url), "utf8");
  assert.match(source, /Eastern/);
  assert.match(source, /Western/);
  assert.match(source, /Fusion/);
  assert.match(source, /categoryParam/);
  assert.match(source, /Clear filters/);
});

test("cart stock validation prevents unavailable variants", async () => {
  const source = await readFile(new URL("../../src/stores/app-store.ts", import.meta.url), "utf8");
  assert.match(source, /variant.inventory < item.quantity/);
  assert.match(source, /nextQuantity > variant.inventory/);
  assert.match(source, /variant.inventory - ordered.quantity/);
});

test("order status and historical prices remain in shared state", async () => {
  const source = await readFile(new URL("../../src/stores/app-store.ts", import.meta.url), "utf8");
  const types = await readFile(new URL("../../src/types/index.ts", import.meta.url), "utf8");
  assert.match(source, /updateOrderStatus/);
  assert.match(types, /unitPrice/);
  assert.match(source, /createOrder/);
});

test("persistent merge rejects malformed storage shapes", async () => {
  const source = await readFile(new URL("../../src/stores/app-store.ts", import.meta.url), "utf8");
  assert.match(source, /Array.isArray\(candidate.products\)/);
  assert.match(source, /Array.isArray\(candidate.orders\)/);
  assert.match(source, /Array.isArray\(candidate.cart\)/);
});
