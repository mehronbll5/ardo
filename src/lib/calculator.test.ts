import { describe, expect, it } from "vitest";
import { depositIncome, loanPayment } from "./calculator";

describe("calculator", () => {
  it("computes an annuity payment", () => {
    expect(loanPayment(10000, 24, 12).monthly).toBeCloseTo(945.6, 2);
  });
  it("divides evenly for a 0% loan", () => {
    expect(loanPayment(6000, 0, 6).monthly).toBe(1000);
  });
  it("computes monthly deposit interest", () => {
    expect(depositIncome(10000, 15, 12).monthly).toBeCloseTo(125, 6);
    expect(depositIncome(10000, 15, 12).interest).toBeCloseTo(1500, 6);
  });
  it("returns zeros for invalid input", () => {
    expect(loanPayment(Number.NaN, 24, 12).monthly).toBe(0);
    expect(depositIncome(-1, 15, 12).interest).toBe(0);
  });
});
