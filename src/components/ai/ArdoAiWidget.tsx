import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Bot,
  Check,
  LoaderCircle,
  MessageCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { askArdoAi } from "@/lib/ai/ardo-ai.server";
import type { ArdoAiMessage } from "@/lib/ai/ai-validation";
import { cn } from "@/lib/utils";

type Language = "tg" | "ru" | "en";
type ChatMessage = ArdoAiMessage & { id: string };

const copy = {
  tg: {
    title: "Ardo AI",
    subtitle: "Ёрдамчии виртуалии Ardo Capital",
    greeting:
      "Салом! Ман Ardo AI ҳастам. Дар бораи қарзҳо, пасандозҳо ва хизматрасониҳои мо савол диҳед.",
    placeholder: "Паёми худро нависед...",
    send: "Фиристодан",
    newChat: "Суҳбати нав",
    privacy: "Маълумоти махфӣ, парол ё рамзи SMS нафиристед.",
    online: "Онлайн · Ёрдамчии AI",
    error: "Паём фиристода нашуд. Лутфан аз нав кӯшиш кунед.",
    suggestions: [
      "Кадом хизматрасониҳо доред?",
      "Дар бораи пасандозҳо нақл кунед",
      "Чӣ тавр барои қарз муроҷиат кунам?",
    ],
    disclaimer:
      "Ҷавобҳои AI метавонанд хато бошанд. Шартҳои молиявиро бо корманди ташкилот тасдиқ кунед.",
  },
  ru: {
    title: "Ardo AI",
    subtitle: "Виртуальный помощник Ardo Capital",
    greeting:
      "Здравствуйте! Я Ardo AI. Задайте вопрос о кредитах, депозитах и услугах Ardo Capital.",
    placeholder: "Напишите сообщение...",
    send: "Отправить",
    newChat: "Новый диалог",
    privacy: "Не отправляйте пароли, коды из SMS и конфиденциальные данные.",
    online: "Онлайн · AI-помощник",
    error: "Не удалось отправить сообщение. Попробуйте ещё раз.",
    suggestions: [
      "Какие услуги вы предоставляете?",
      "Расскажите о депозитах",
      "Как подать заявку на кредит?",
    ],
    disclaimer:
      "Ответы ИИ могут содержать ошибки. Подтверждайте финансовые условия у сотрудников организации.",
  },
  en: {
    title: "Ardo AI",
    subtitle: "Ardo Capital virtual assistant",
    greeting: "Hello! I'm Ardo AI. Ask me about Ardo Capital loans, deposits and services.",
    placeholder: "Write a message...",
    send: "Send",
    newChat: "New chat",
    privacy: "Do not send passwords, SMS codes or confidential data.",
    online: "Online · AI assistant",
    error: "Your message could not be sent. Please try again.",
    suggestions: [
      "What services do you offer?",
      "Tell me about deposits",
      "How can I apply for a loan?",
    ],
    disclaimer:
      "AI responses may be inaccurate. Confirm financial terms with the organization’s staff.",
  },
} satisfies Record<Language, Record<string, string | string[]>>;

function initialLanguage(): Language {
  if (typeof navigator === "undefined") return "tg";
  const language = navigator.language.toLowerCase();
  if (language.startsWith("ru")) return "ru";
  if (language.startsWith("en")) return "en";
  return "tg";
}

function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;
}

export function ArdoAiWidget() {
  const [language, setLanguage] = useState<Language>("tg");
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const t = copy[language];

  useEffect(() => setLanguage(initialLanguage()), []);
  useEffect(() => {
    if (isOpen)
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [isOpen, messages, isSending]);
  useEffect(() => {
    if (isOpen) window.setTimeout(() => inputRef.current?.focus(), 120);
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const content = text.trim();
    if (!content || isSending || content.length > 1_500) return;
    const userMessage: ChatMessage = { id: makeId(), role: "user", content };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setDraft("");
    setError(false);
    setIsSending(true);
    try {
      const history = nextMessages
        .slice(-10)
        .map(({ role, content: messageContent }) => ({ role, content: messageContent }));
      const result = await askArdoAi({ data: { messages: history } });
      if (!result.ok) {
        setError(true);
        setMessages((current) => [
          ...current,
          { id: makeId(), role: "assistant", content: result.answer },
        ]);
      } else {
        setMessages((current) => [
          ...current,
          { id: makeId(), role: "assistant", content: result.answer },
        ]);
      }
    } catch {
      setError(true);
    } finally {
      setIsSending(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(draft);
  };

  const resetChat = () => {
    setMessages([]);
    setDraft("");
    setError(false);
  };

  return (
    <div className="ardo-ai-root">
      {isOpen && (
        <section className="ardo-ai-panel" aria-label={t.title as string}>
          <header className="ardo-ai-header">
            <div className="flex min-w-0 items-center gap-3">
              <span className="ardo-ai-avatar">
                <Sparkles className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-base font-extrabold">{t.title}</h2>
                <p className="truncate text-xs text-white/75">{t.online}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div className="ardo-ai-language" aria-label="Language">
                {(["tg", "ru", "en"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLanguage(item)}
                    aria-pressed={language === item}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="ardo-ai-icon-button"
                onClick={resetChat}
                aria-label={t.newChat as string}
                title={t.newChat as string}
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="ardo-ai-icon-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div className="ardo-ai-messages" ref={scrollRef} aria-live="polite">
            {messages.length === 0 ? (
              <div className="flex min-h-full flex-col justify-center py-6">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-primary">
                  <Bot className="h-7 w-7" />
                </div>
                <h3 className="text-center text-lg font-extrabold text-foreground">{t.title}</h3>
                <p className="mx-auto mt-2 max-w-[280px] text-center text-sm leading-6 text-muted-foreground">
                  {t.greeting}
                </p>
                <div className="mt-6 grid gap-2">
                  {(t.suggestions as string[]).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="ardo-ai-suggestion"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "ardo-ai-message-row",
                    message.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {message.role === "assistant" && (
                    <span className="ardo-ai-small-avatar">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <div
                    className={cn(
                      "ardo-ai-bubble",
                      message.role === "user" ? "ardo-ai-user-bubble" : "ardo-ai-assistant-bubble",
                    )}
                  >
                    {message.content}
                  </div>
                  {message.role === "user" && (
                    <span className="ardo-ai-small-user">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
              ))
            )}
            {isSending && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="ardo-ai-small-avatar">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <LoaderCircle className="h-4 w-4 animate-spin" /> Ardo AI...
              </div>
            )}
            {error && (
              <p role="alert" className="text-xs text-destructive">
                {t.error}
              </p>
            )}
          </div>

          <div className="ardo-ai-footer">
            <div className="mb-2 flex items-start gap-2 text-[11px] leading-4 text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              {t.privacy}
            </div>
            <form onSubmit={onSubmit} className="flex items-end gap-2">
              <Textarea
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    void sendMessage(draft);
                  }
                }}
                placeholder={t.placeholder as string}
                maxLength={1_500}
                rows={1}
                className="max-h-28 min-h-11 resize-none rounded-2xl border-border bg-background py-3 text-sm focus-visible:ring-primary"
                aria-label={t.placeholder as string}
              />
              <Button
                type="submit"
                variant="gradient"
                size="icon"
                className="h-11 w-11 shrink-0 rounded-2xl"
                disabled={!draft.trim() || isSending}
                aria-label={t.send as string}
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-center text-[10px] leading-4 text-muted-foreground">
              {t.disclaimer}
            </p>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="ardo-ai-launcher"
        aria-label={isOpen ? "Close Ardo AI" : "Open Ardo AI"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6" />
            <span className="ardo-ai-launcher-label">Ardo AI</span>
          </>
        )}
        {!isOpen && <span className="ardo-ai-launcher-pulse" />}
      </button>
    </div>
  );
}
