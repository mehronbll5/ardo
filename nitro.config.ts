import { defineConfig } from "nitro";

/** Keep Cloudflare dashboard deployments and source-controlled bindings aligned. */
export default defineConfig({
  cloudflare: {
    wrangler: {
      ai: { binding: "AI" },
      // 10 chat requests per minute for each client IP.
      ratelimits: [
        { name: "AI_RATE_LIMITER", namespace_id: "1001", simple: { limit: 10, period: 60 } },
      ],
      previews: {
        ai: { binding: "AI" },
        ratelimits: [
          { name: "AI_RATE_LIMITER", namespace_id: "1002", simple: { limit: 10, period: 60 } },
        ],
      },
    },
  },
});
