type RateLimiter = {
  limit(options: { key: string }): Promise<{ success: boolean }>;
};

/** Requests without a client IP (local development) share one bucket. */
export async function isWithinRateLimit(limiter: RateLimiter, clientIp: string | undefined) {
  const { success } = await limiter.limit({ key: clientIp ?? "unknown" });
  return success;
}
