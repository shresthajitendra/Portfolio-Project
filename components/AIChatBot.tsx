"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Cpu, User } from "lucide-react";
import { PERSONAL_INFO, SKILLS, PROJECTS } from "@/constants";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Connection established. I am JITENDRA_AI_CORE. Ask me about his projects, skills, education, services, or coding journey, and I will parse the telemetry.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Local semantic heuristic reply engine (easily swappable for real LLM fetch)
  const getBotResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes("skill") || q.includes("tech") || q.includes("language") || q.includes("framework")) {
      const topSkills = SKILLS.slice(0, 5).map((s) => s.name).join(", ");
      return `Jitendra has a strong skillset across frontend and backend. Top competencies include: ${topSkills}, Three.js, Python, and C/C++. He has a total portfolio of ${SKILLS.length} key technologies.`;
    }
    
    if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
      const titles = PROJECTS.map((p) => p.title).join(" | ");
      return `He has developed several cutting-edge systems: ${titles}. Most involve graphics pipelines, generative design, and machine learning modules.`;
    }

    if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("social")) {
      return `You can establish contact with Jitendra via email: ${PERSONAL_INFO.email}, or inspect his coordinates on GitHub: ${PERSONAL_INFO.github} and LinkedIn.`;
    }

    if (q.includes("education") || q.includes("study") || q.includes("university") || q.includes("nepal")) {
      return `Jitendra is currently pursuing a Bachelor of Science in Computer Science & IT at Tribhuvan University, Nepal. He is also taking advanced self-taught streams in Deep Learning and Shaders.`;
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("who are you")) {
      return `Greetings. I am Jitendra's synthetic AI core. I can provide details on his credentials, coding journey, and contact endpoints.`;
    }

    // Default catch-all response
    return `Query processed. Jitendra Shrestha is a Future AI Engineer and Creative Developer specializing in Next.js, WebGL, and ML integrations. For specific contracts or inquiries, please contact him directly at ${PERSONAL_INFO.email}.`;
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessageText = input.trim();
    const timestampStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append user message
    setMessages((prev) => [...prev, { sender: "user", text: userMessageText, timestamp: timestampStr }]);
    setInput("");
    setIsTyping(true);

    // Simulate orbital AI core typing lag
    setTimeout(() => {
      // NOTE FOR OPENAI CONNECTIVITY:
      // To connect to real OpenAI API, change this callback to fetch:
      // const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: userMessageText }) });
      // const data = await res.json();
      // const responseText = data.reply;

      const botReplyText = getBotResponse(userMessageText);
      
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Trigger Orb */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-[9990] w-14 h-14 rounded-full bg-zinc-950/80 border border-cyan-500/30 text-cyan-400 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300 hover:scale-105"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <Cpu size={22} className="animate-spin-slow" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Glassmorphic Chat Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 w-[340px] md:w-[380px] h-[480px] z-[9989] rounded-2xl border border-[var(--card-border)] bg-zinc-950/80 backdrop-blur-xl flex flex-col shadow-[0_15px_40px_rgba(0,0,0,0.6)] overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-zinc-900 bg-zinc-950/50 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <div>
                  <h3 className="text-xs font-bold font-mono text-zinc-100 tracking-wider">
                    JITENDRA_AI_CORE v1.0
                  </h3>
                  <p className="text-[9px] text-zinc-500 font-mono">
                    STATUS: SYNC_GATEWAY_ONLINE
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 scrollbar-thin scrollbar-thumb-zinc-800">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-2 max-w-[85%] ${
                    msg.sender === "user" ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                      msg.sender === "user"
                        ? "border-amber-500/20 bg-amber-500/5 text-amber-300"
                        : "border-cyan-500/20 bg-cyan-500/5 text-cyan-300"
                    }`}
                  >
                    {msg.sender === "user" ? <User size={13} /> : <Cpu size={13} />}
                  </div>
                  
                  <div className="flex flex-col gap-0.5">
                    <div
                      className={`px-3 py-2 rounded-xl text-xs leading-relaxed font-sans ${
                        msg.sender === "user"
                          ? "bg-amber-500/10 text-amber-100 rounded-tr-none border border-amber-500/20"
                          : "bg-zinc-900/60 text-zinc-300 rounded-tl-none border border-zinc-800/40"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-zinc-600 font-mono px-1">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 max-w-[80%] self-start">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 border border-cyan-500/20 bg-cyan-500/5 text-cyan-300">
                    <Cpu size={13} className="animate-pulse" />
                  </div>
                  <div className="bg-zinc-900/60 text-zinc-500 px-3.5 py-2.5 rounded-xl rounded-tl-none border border-zinc-800/40 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSend}
              className="p-3 border-t border-zinc-900 bg-zinc-950/40 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query portfolio database..."
                className="flex-1 bg-zinc-900/50 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-cyan-500/50 transition-colors font-mono"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
