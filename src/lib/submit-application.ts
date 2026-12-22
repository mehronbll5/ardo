import { createServerFn } from "@tanstack/react-start";

import { formatApplication, parseApplication } from "./application";

/** Sends an application to the staff Telegram chat. The bot token stays on the server. */
export const submitApplication = createServerFn({ method: "POST" })
  .validator((data: unknown) => parseApplication(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };

    const token = process.env["TELEGRAM_BOT_TOKEN"];
    const chatId = process.env["TELEGRAM_CHAT_ID"];
    if (!token || !chatId) {
      console.error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not set");
      return { ok: false };
    }

    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: formatApplication(data) }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) console.error("Telegram error", res.status);
      return { ok: res.ok };
    } catch (error) {
      console.error("Telegram request failed", error instanceof Error ? error.name : error);
      return { ok: false };
    }
  });
