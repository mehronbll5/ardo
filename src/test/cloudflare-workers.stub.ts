// Test stand-in for the "cloudflare:workers" runtime module, which only exists inside Workers.
export const env = {
  AI_RATE_LIMITER: {
    limit: async (): Promise<{ success: boolean }> => ({ success: true }),
  },
  AI: {
    run: async (): Promise<unknown> => ({ choices: [{ message: { content: "test" } }] }),
  },
};
