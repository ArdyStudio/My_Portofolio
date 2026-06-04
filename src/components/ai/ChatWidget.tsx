"use client";

import { useChat } from "@ai-sdk/react";
import type { Message } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import {
  CHAT_BUBBLE_HINT,
  CHAT_SUGGESTIONS,
  WELCOME_MESSAGE,
} from "@/lib/data";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { WaveformIcon } from "./WaveformIcon";

function getMessageText(message: Message): string {
  if (typeof message.content === "string" && message.content.length > 0) {
    return message.content;
  }
  if (message.parts?.length) {
    return message.parts
      .filter(
        (part): part is { type: "text"; text: string } => part.type === "text",
      )
      .map((part) => part.text)
      .join("");
  }
  return "";
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const typedWelcome = useTypingEffect(WELCOME_MESSAGE, open, 24);

  const { messages, input, setInput, append, handleSubmit, isLoading, error } =
    useChat({
      api: "/api/chat",
    });

  const closeChat = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setShowBubble(!open);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading, typedWelcome]);

  useEffect(() => {
    if (!open) return;

    const inputEl = panelRef.current?.querySelector<HTMLInputElement>(
      'input[placeholder="Ask anything..."]',
    );
    inputEl?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeChat();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeChat]);

  const onSuggestion = async (text: string) => {
    if (!open) setOpen(true);
    if (isLoading) return;
    await append({ role: "user", content: text });
  };

  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    handleSubmit(e);
  };

  return (
    <>
      <AnimatePresence>
        {!open && showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed bottom-28 right-6 z-40 max-w-[260px] rounded-2xl border border-white/10 bg-[#1E293B]/70 px-4 py-3 text-sm leading-relaxed text-[#F8FAFC] backdrop-blur-lg sm:right-8"
          >
            {CHAT_BUBBLE_HINT}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="portfolio-chat-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-chat-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed bottom-24 right-6 z-40 flex h-[450px] w-80 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E293B]/60 shadow-2xl backdrop-blur-xl md:right-8 md:w-96"
          >
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div>
                <p
                  id="portfolio-chat-title"
                  className="font-space-grotesk text-sm font-semibold text-[#F8FAFC]"
                >
                  Portfolio AI
                </p>
                <p className="text-xs text-[#94A3B8]">Powered by Vercel AI SDK</p>
              </div>
              <button
                type="button"
                onClick={closeChat}
                className="rounded-full p-1.5 text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
              aria-live="polite"
              aria-relevant="additions"
            >
              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-white/10 bg-[#0B0F19]/60 px-3 py-2.5 text-sm leading-relaxed text-[#F8FAFC]">
                {typedWelcome}
                {typedWelcome.length < WELCOME_MESSAGE.length && (
                  <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#06B6D4]" />
                )}
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[90%] rounded-2xl px-3 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "ml-auto rounded-br-md bg-[#06B6D4]/20 text-[#F8FAFC]"
                      : "rounded-bl-md border border-white/10 bg-[#0B0F19]/60 text-[#F8FAFC]"
                  }`}
                >
                  {getMessageText(message)}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-1 px-1 py-2" aria-hidden>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#06B6D4]"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              )}

              {error && (
                <p className="text-xs leading-relaxed text-red-400" role="alert">
                  {error.message === "An error occurred."
                    ? "The assistant failed. Check your OpenAI API key, billing, and restart the dev server after editing .env.local."
                    : error.message ||
                      "Unable to reach AI. Add OPENAI_API_KEY to .env.local."}
                </p>
              )}
            </div>

            <div className="border-t border-white/10 px-3 py-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {CHAT_SUGGESTIONS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => onSuggestion(s.message)}
                    disabled={isLoading}
                    className="rounded-full border border-white/10 bg-[#0B0F19]/50 px-3 py-1.5 text-xs text-[#94A3B8] transition-colors duration-300 hover:border-[#06B6D4]/40 hover:text-[#06B6D4] disabled:opacity-50"
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <form onSubmit={onFormSubmit} className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  maxLength={2000}
                  className="flex-1 rounded-full border border-white/10 bg-[#0B0F19]/60 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/70 outline-none transition-colors focus:border-[#06B6D4]/50"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#06B6D4] text-[#0B0F19] transition-opacity disabled:opacity-40 glow-cyan"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed bottom-8 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#06B6D4]/40 bg-[#1E293B]/60 backdrop-blur-lg md:right-8 ${
          open ? "glow-cyan" : "glow-cyan-strong"
        }`}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
      >
        <WaveformIcon className="h-6 w-6" />
      </motion.button>
    </>
  );
}
