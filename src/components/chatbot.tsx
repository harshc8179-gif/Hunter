"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Minimize2,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "bot" | "user";
  content: string;
  timestamp: Date;
}

const QUICK_REPLIES = [
  "What services do you offer?",
  "How much does it cost?",
  "Book a consultation",
  "Tell me about AI agents",
];

const BOT_RESPONSES: Record<string, string> = {
  services:
    "We offer four core services:\n\n• **AI Agents** — custom chatbots & support agents\n• **Business Automation** — workflows, CRM & email\n• **AI Development** — RAG systems, LLM apps & SaaS\n• **Integrations** — OpenAI, Claude, n8n, HubSpot & more\n\nWould you like details on any of these?",
  pricing:
    "Our plans start at **$499/month** (Starter) for AI chatbots and basic automation. The **Growth plan** at $1,499/month includes custom AI agents and CRM integration. **Enterprise** is custom-priced with a dedicated AI team.\n\nWould you like to schedule a free consultation to find the right fit?",
  consultation:
    "Great choice! You can book a **free 30-minute strategy call** with our AI experts. No commitment required.\n\n→ [Book your consultation](/contact)\n\nOr share your email and we'll reach out within 24 hours.",
  agents:
    "Our **AI Agents** include:\n\n• Custom AI Assistants trained on your data\n• Lead-qualifying chatbots\n• Knowledge base bots with RAG\n• 24/7 customer support agents\n\nClients typically see **90% faster response times**. Want a demo?",
  default:
    "Thanks for reaching out! I'm Hunter, the AI assistant for Hunter.AI. I can help you learn about our services, pricing, or book a free consultation.\n\nWhat would you like to know?",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("service") || lower.includes("offer") || lower.includes("do you"))
    return BOT_RESPONSES.services;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("plan") || lower.includes("much"))
    return BOT_RESPONSES.pricing;
  if (lower.includes("consult") || lower.includes("book") || lower.includes("call") || lower.includes("meeting"))
    return BOT_RESPONSES.consultation;
  if (lower.includes("agent") || lower.includes("chatbot") || lower.includes("bot"))
    return BOT_RESPONSES.agents;
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey"))
    return "Hello! 👋 Welcome to Hunter.AI. I'm here to help you explore AI automation solutions for your business. How can I assist you today?";
  return BOT_RESPONSES.default;
}

function formatMessage(text: string) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\[([^\]]+)\]\(([^)]+)\))/g);
    return (
      <span key={i}>
        {parts.map((part, j) => {
          if (part?.startsWith("**") && part.endsWith("**")) {
            return <strong key={j}>{part.slice(2, -2)}</strong>;
          }
          const linkMatch = part?.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (linkMatch) {
            return (
              <Link key={j} href={linkMatch[2]} className="text-blue-400 underline underline-offset-2 hover:text-blue-300">
                {linkMatch[1]}
              </Link>
            );
          }
          return part;
        })}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    );
  });
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      content:
        "Hi! I'm **Hunter AI**, your virtual assistant. I can help you explore our AI automation services, pricing, or book a free consultation. How can I help?",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, minimized]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "bot",
          content: getBotResponse(text),
          timestamp: new Date(),
        },
      ]);
    }, 900 + Math.random() * 600);
  };

  return (
    <>
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-[400px] flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-2xl shadow-black/20 sm:bottom-6 sm:right-24"
            style={{ height: "min(560px, calc(100vh - 8rem))" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-zinc-900 px-4 py-3.5 dark:bg-zinc-950">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Bot className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-zinc-900 bg-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Hunter AI</p>
                  <p className="flex items-center gap-1 text-xs text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online — replies instantly
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setMinimized(true)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-zinc-50 dark:bg-zinc-950/50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-2.5",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  {msg.role === "bot" && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white mt-0.5">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-blue-600 text-white rounded-br-md"
                        : "bg-white dark:bg-zinc-900 border border-border text-foreground rounded-bl-md shadow-sm"
                    )}
                  >
                    {msg.role === "bot" ? formatMessage(msg.content) : msg.content}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md border border-border bg-white dark:bg-zinc-900 px-4 py-3 shadow-sm">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-zinc-400"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2 border-t border-border/50 pt-3 bg-background">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground hover:border-blue-500/50 hover:text-blue-500 hover:bg-blue-500/5 transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border bg-background p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about our AI services..."
                  className="flex-1 rounded-xl border border-border bg-muted/30 px-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500/50"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={!input.trim() || typing}
                  className="h-10 w-10 shrink-0 rounded-xl bg-blue-600 hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Powered by Hunter.AI ·{" "}
                <Link href="/contact" className="text-blue-500 hover:underline">
                  Talk to a human
                </Link>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimized bar */}
      <AnimatePresence>
        {open && minimized && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => setMinimized(false)}
            className="fixed bottom-6 right-24 z-50 flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 shadow-lg hover:shadow-xl transition-shadow"
          >
            <MessageSquare className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium">Continue chat</span>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        onClick={() => {
          if (open && minimized) {
            setMinimized(false);
          } else {
            setOpen(!open);
            setMinimized(false);
          }
        }}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl",
          open && !minimized
            ? "bg-zinc-800 text-white"
            : "bg-blue-600 text-white shadow-blue-600/30"
        )}
        aria-label={open ? "Close chat" : "Open AI chat"}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {open && !minimized ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-5 w-5" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Bot className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
