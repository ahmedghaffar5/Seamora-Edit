import { describe, expect, it } from "vitest";
import { formatPKR, formatUSD, roundMoney } from "@/lib/money";

describe("money calculations", () => {
  it("rounds reliable currency values", () => {
    expect(roundMoney(12900.004)).toBe(12900);
  });

  it("formats PKR with the academic example", () => {
    expect(formatPKR(12900)).toBe("PKR 12,900");
  });

  it("marks USD as a fixed demonstration conversion", () => {
    expect(formatUSD(12900)).toBe("$46");
  });
});
