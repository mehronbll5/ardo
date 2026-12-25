import { describe, expect, it } from "vitest";

import { isWithinRateLimit } from "./ai-rate-limit";

describe("isWithinRateLimit", () => {
  it("limits by client IP", async () => {
    const keys: string[] = [];
    const limiter = {
      limit: async ({ key }: { key: string }) => {
        keys.push(key);
        return { success: false };
      },
    };

    expect(await isWithinRateLimit(limiter, "203.0.113.7")).toBe(false);
    expect(await isWithinRateLimit(limiter, undefined)).toBe(false);
    expect(keys).toEqual(["203.0.113.7", "unknown"]);
  });
});
