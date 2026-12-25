export type ArdoAiRole = "user" | "assistant";

export type ArdoAiMessage = {
  role: ArdoAiRole;
  content: string;
};

export type ArdoAiInput = {
  messages: ArdoAiMessage[];
};

const MAX_MESSAGE_LENGTH = 1_500;
const MAX_HISTORY_MESSAGES = 10;

/** Validate untrusted browser input before it reaches the model. */
export function parseArdoAiInput(value: unknown): ArdoAiInput {
  if (!value || typeof value !== "object" || !("messages" in value)) {
    throw new Error("Invalid chat request.");
  }

  const rawMessages = (value as { messages?: unknown }).messages;
  if (
    !Array.isArray(rawMessages) ||
    rawMessages.length === 0 ||
    rawMessages.length > MAX_HISTORY_MESSAGES
  ) {
    throw new Error("Invalid conversation length.");
  }

  const messages = rawMessages.map((item): ArdoAiMessage => {
    if (!item || typeof item !== "object") throw new Error("Invalid message.");
    const candidate = item as { role?: unknown; content?: unknown };
    if (candidate.role !== "user" && candidate.role !== "assistant") {
      throw new Error("Invalid message role.");
    }
    if (typeof candidate.content !== "string") throw new Error("Invalid message content.");
    const content = candidate.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH)
      throw new Error("Message is empty or too long.");
    return { role: candidate.role, content };
  });

  if (messages[messages.length - 1]?.role !== "user") {
    throw new Error("The latest message must be from the user.");
  }

  return { messages };
}

export function extractArdoAiText(result: unknown): string {
  if (!result || typeof result !== "object") return "";
  const choices = (result as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || !choices[0] || typeof choices[0] !== "object") return "";
  const message = (choices[0] as { message?: unknown }).message;
  if (!message || typeof message !== "object") return "";
  const content = (message as { content?: unknown }).content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) =>
        part && typeof part === "object" && "text" in part && typeof part.text === "string"
          ? part.text
          : "",
      )
      .join("")
      .trim();
  }
  return "";
}
