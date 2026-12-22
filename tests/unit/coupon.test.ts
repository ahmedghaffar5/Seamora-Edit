import { describe, expect, it } from "vitest";

function calculateCoupon(subtotal: number, code: string) {
  return code.trim().toUpperCase() === "SEAMORA10" ? Math.round(subtotal * 0.1) : 0;
}

describe("coupon calculation", () => {
  it("applies 10 percent to SEAMORA10", () => {
    expect(calculateCoupon(12900, "SEAMORA10")).toBe(1290);
  });

  it("rejects an invalid coupon", () => {
    expect(calculateCoupon(12900, "INVALID")).toBe(0);
  });
});
