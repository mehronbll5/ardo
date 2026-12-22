import { describe, expect, it } from "vitest";
import { parseApplication } from "./application";

const ok = { product: "Деҳқон", name: "Али", phone: "+992 90 000 00 00", amount: 5000, months: 12, consent: true };

describe("parseApplication", () => {
  it("accepts a valid application", () => {
    expect(parseApplication(ok).amount).toBe(5000);
  });
  it.each([{ phone: "123" }, { amount: 0 }, { months: 1.5 }, { consent: false }, { name: " " }])("rejects %o", (bad) => {
    expect(() => parseApplication({ ...ok, ...bad })).toThrow();
  });
});
