declare module "cloudflare:workers" {
  interface ArdoWorkersAiBinding {
    run(
      model: string,
      input: {
        messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
        max_completion_tokens?: number;
        temperature?: number;
        stream?: boolean;
        chat_template_kwargs?: { enable_thinking?: boolean };
      },
    ): Promise<unknown>;
  }

  export const env: {
    AI: ArdoWorkersAiBinding;
    AI_RATE_LIMITER: {
      limit(options: { key: string }): Promise<{ success: boolean }>;
    };
  };
}
