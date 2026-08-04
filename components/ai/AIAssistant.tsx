"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles } from "lucide-react";
import { AI_FAQS } from "@/lib/data";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  typing?: boolean;
}

function getAIResponse(query: string): string {
  const q = query.toLowerCase();
  for (const faq of AI_FAQS) {
    if (faq.patterns.some((p) => q.includes(p))) {
      return faq.answer;
    }
  }
  return "I'm here to help with TSEC Cultural Committee queries! You can ask me about **upcoming events**, **registration**, **venues**, **certificates**, or **how to contact us**. What would you like to know? 😊";
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(139,92,246,0.2)" }}>
        <Bot size={14} className="text-accent-purple" />
      </div>
      <div className="glass-light rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-text-muted"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";

  // Parse markdown-ish bold
  const renderContent = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) =>
      i % 2 === 1 ? <strong key={i} className="text-white">{part}</strong> : part
    );
  };

  return (
    <div className={`flex items-end gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 ${
          isUser ? "bg-accent-purple/20" : "bg-accent-blue/10"
        }`}
      >
        {isUser ? (
          <User size={13} className="text-accent-purple" />
        ) : (
          <Bot size={13} className="text-accent-blue" />
        )}
      </div>
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-accent-purple/20 text-white rounded-br-sm"
            : "glass-light text-text-secondary rounded-bl-sm"
        }`}
        style={{ whiteSpace: "pre-line" }}
      >
        {renderContent(msg.content)}
      </div>
    </div>
  );
}

const QUICK_QUESTIONS = [
  "When is Freshers?",
  "How do I register?",
  "Tell me about Nebula",
  "Get certificate",
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content:
        "Hey! 👋 I'm your TSEC Cultural Committee assistant. Ask me anything about events, registration, venues, or certificates!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [idCounter, setIdCounter] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 400);
  }, [open]);

  const sendMessage = (text?: string) => {
    const query = (text || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: idCounter,
      role: "user",
      content: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setIdCounter((c) => c + 2);

    setTimeout(() => {
      const response = getAIResponse(query);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: idCounter + 1, role: "assistant", content: response },
      ]);
    }, 1200 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring" }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-glow-lg"
        style={{
          background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
        }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        data-cursor-hover
        aria-label="AI Assistant"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={20} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <Sparkles size={20} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Ping */}
        {!open && (
          <span className="absolute -top-1 -right-1 w-3 h-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-cyan" />
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] sm:w-[380px] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {/* Header */}
            <div
              className="p-4 flex items-center gap-3"
              style={{ background: "linear-gradient(135deg, #0d0d1a, #111111)" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(139,92,246,0.2)" }}
              >
                <Bot size={16} className="text-accent-purple" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  TSEC Assistant
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-text-muted text-xs">Online</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto text-text-muted hover:text-white transition-colors"
                data-cursor-hover
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              className="h-72 overflow-y-auto flex flex-col gap-3 p-4 no-scrollbar"
              style={{ background: "#0a0a0a" }}
            >
              {messages.map((msg) => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
              {typing && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div
              className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar"
              style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs text-text-secondary glass-light hover:text-white hover:border-accent-purple/30 transition-all duration-200"
                  data-cursor-hover
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div
              className="p-3 flex gap-2 items-center"
              style={{ background: "#0d0d0d", borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-sm text-white placeholder-text-muted outline-none"
              />
              <motion.button
                onClick={() => sendMessage()}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: input.trim()
                    ? "linear-gradient(135deg, #8b5cf6, #3b82f6)"
                    : "rgba(255,255,255,0.05)",
                }}
                data-cursor-hover
              >
                <Send size={14} className={input.trim() ? "text-white" : "text-text-muted"} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
