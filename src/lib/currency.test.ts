import { describe, expect, it } from "vitest";
import { convert } from "./currency";

describe("currency converter (NBT rates)", () => {
  it("converts 100 USD to 920.86 TJS", () => {
    expect(convert(100, "USD", "TJS")).toBeCloseTo(920.86, 2);
  });
  it("converts 1 EUR to USD through TJS", () => {
    expect(convert(1, "EUR", "USD")).toBeCloseTo(10.3311 / 9.2086, 6);
  });
  it("returns 0 for invalid input", () => {
    expect(convert(Number.NaN, "USD", "TJS")).toBe(0);
  });
});
