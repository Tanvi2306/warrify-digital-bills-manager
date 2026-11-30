import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, User } from "lucide-react";
import { Input } from "@/components/ui/input";

type Msg = { role: "user" | "bot"; text: string };

const botResponses: Record<string, string> = {
  "expire this month": "📋 You have **2 products** expiring this month:\n\n1. **Dyson V15 Detect** — Expires March 20, 2025\n2. **Sony WH-1000XM5** — Expires March 15, 2025\n\nWould you like to start a claim or extend warranty?",
  "expired": "❌ You have **1 expired** product:\n\n• **Whirlpool Washing Machine** — Expired March 5, 2024\n\nI can help you find extended warranty options!",
  "ac warranty": "Your **LG 55\" OLED TV** warranty is valid until **June 10, 2026**. That's about 15 months remaining. ✅",
  default: "I can help you check warranty status, find expiring products, or start claims. Try asking:\n\n• \"Which products expire this month?\"\n• \"Show expired products\"\n• \"When does my TV warranty expire?\"",
};

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("expire") && lower.includes("month")) return botResponses["expire this month"];
  if (lower.includes("expired")) return botResponses["expired"];
  if (lower.includes("ac") || lower.includes("tv") || lower.includes("warranty expire")) return botResponses["ac warranty"];
  return botResponses["default"];
};

const Chat = () => {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "bot", text: "👋 Hi! I'm your Warrify AI assistant. Ask me anything about your warranties!" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "bot", text: getResponse(userMsg) }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)]">
      <div className="mb-4">
        <h2 className="text-xl font-display font-bold flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" /> <span className="gradient-text">AI Assistant</span>
        </h2>
      </div>

      <div className="flex-1 glass-card p-4 overflow-y-auto space-y-3 mb-4">
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
              {m.role === "bot" && (
                <div className="h-7 w-7 rounded-full gradient-bg flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="h-3.5 w-3.5 text-foreground" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "gradient-bg text-foreground" : "bg-muted/40"}`}>
                <div className="whitespace-pre-wrap">{m.text}</div>
              </div>
              {m.role === "user" && (
                <div className="h-7 w-7 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && (
          <div className="flex gap-3">
            <div className="h-7 w-7 rounded-full gradient-bg flex items-center justify-center shrink-0">
              <Bot className="h-3.5 w-3.5 text-foreground" />
            </div>
            <div className="bg-muted/40 rounded-xl px-4 py-2.5 text-sm">
              <span className="animate-pulse">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={bottom} />
      </div>

      <div className="flex gap-2">
        <Input placeholder="Ask about your warranties..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} className="bg-muted/50 border-border" />
        <button onClick={send} className="gradient-bg h-10 w-10 rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity shrink-0">
          <Send className="h-4 w-4 text-foreground" />
        </button>
      </div>
    </div>
  );
};

export default Chat;
