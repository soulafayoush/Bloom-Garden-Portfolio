"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Flower2 } from "lucide-react";
import { useLanguageStore } from "@/store/useLanguageStore";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const { locale } = useLanguageStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        locale === "ar"
          ? "مرحباً! أنا مساعد بلوم الذكي. كيف يمكنني مساعدتك في تصميم باقتك المثالية؟"
          : "Hello! I'm Bloom's AI assistant. How can I help you design your perfect bouquet?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 100) + "px";
    }
  }, [input]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      // Keep last 6 messages for context history
      const history = updatedMessages.slice(-6).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim(), history }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const data = await response.json();
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content:
          data.message ||
          (locale === "ar"
            ? "عذراً، لم أتمكن من معالجة طلبك. حاول مرة أخرى."
            : "Sorry, I couldn't process your request. Please try again."),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content:
            locale === "ar"
              ? "عذراً، واجهت مشكلة في الاتصال. حاول مرة أخرى لاحقاً."
              : "Sorry, I'm having connectivity issues. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const isRTL = locale === "ar";

  return (
    <div className="fixed bottom-6 start-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
            className="absolute bottom-20 start-0 w-[calc(100vw-3rem)] sm:w-360 glass-dark rounded-t-2xl overflow-hidden flex flex-col shadow-[0_0_60px_rgba(139,92,246,0.2)]"
            style={{ maxHeight: "500px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 shrink-0">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                  <Flower2 className="size-4.5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-white leading-tight">
                    {isRTL ? "مساعد بلوم الذكي" : "Bloom AI Assistant"}
                  </p>
                  <p className="text-xs text-bloom-lilac/70">
                    {isRTL ? "دائماً هنا لمساعدتك" : "Always here to help"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="size-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                aria-label={isRTL ? "إغلاق" : "Close"}
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-2xl rounded-be-md"
                        : "bg-white/5 text-white rounded-2xl rounded-bs-md"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-white/5 rounded-2xl rounded-bs-md px-4 py-3 flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-violet-400 animate-bounce [animation-delay:0ms]" />
                    <span className="size-2 rounded-full bg-violet-500 animate-bounce [animation-delay:150ms]" />
                    <span className="size-2 rounded-full bg-purple-500 animate-bounce [animation-delay:300ms]" />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input Area */}
            <div className="px-3 pb-3 pt-2 shrink-0">
              <div className="flex items-end gap-2 bg-white/5 rounded-xl p-1.5 border border-white/5 focus-within:border-violet-500/30 transition-colors">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isRTL
                      ? "اكتب رسالتك..."
                      : "Type your message..."
                  }
                  rows={1}
                  className="flex-1 bg-transparent text-white text-sm placeholder-white/30 resize-none outline-none py-1.5 px-2 min-h-[36px] max-h-[100px]"
                  disabled={isLoading}
                />
                <button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isLoading}
                  className="size-9 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shrink-0 disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all"
                  aria-label={isRTL ? "إرسال" : "Send"}
                >
                  <Send className="size-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.div whileTap={{ scale: 0.9 }} className="relative">
        {/* Pulse Glow Ring */}
        <AnimatePresence>
          {!isOpen && (
            <motion.span
              key="pulse-outer"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 pointer-events-none"
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!isOpen && (
            <motion.span
              key="pulse-inner"
              initial={{ scale: 1, opacity: 0.4 }}
              animate={{ scale: 1.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0.6,
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative size-[60px] rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_45px_rgba(139,92,246,0.5)] transition-shadow cursor-pointer"
          aria-label={isOpen ? (isRTL ? "إغلاق المحادثة" : "Close chat") : (isRTL ? "فتح المحادثة" : "Open chat")}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close-icon"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <X className="size-6" />
              </motion.span>
            ) : (
              <motion.span
                key="sparkle-icon"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center"
              >
                <Sparkles className="size-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </div>
  );
}
