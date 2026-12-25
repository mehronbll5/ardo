import { defineConfig } from "nitro";

/** Keep Cloudflare dashboard deployments and source-controlled bindings aligned. */
export default defineConfig({
  cloudflare: {
    wrangler: {
      ai: { binding: "AI" },
    },
  },
});
