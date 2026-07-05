import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Sparkles, AlertCircle, RefreshCw, Bot, Minimize2 } from "lucide-react";
import { ChatMessage } from "../types";

interface SupportChatProps {
  onBuyClick: () => void;
  isOpenExternal?: boolean;
}

export default function SupportChat({ onBuyClick, isOpenExternal }: SupportChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: "Halo Sobat GFX! 👋 Saya GFX Bot, asisten keuangan digital dari ArrizalGFX. Ada yang mau kamu tanyakan seputar ebook premium 'Cara Cepat Kaya!' ini? Tanya apa saja, saya siap bantu kamu sampai sukses!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync external open request (e.g. from hero section CTA)
  useEffect(() => {
    if (isOpenExternal) {
      setIsOpen(true);
    }
  }, [isOpenExternal]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const quickReplies = [
    "Berapa harga promonya?",
    "Apa saja 10 Modul isinya?",
    "Dapat bonus apa saja?",
    "Minta kupon diskon dong!"
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setError(null);
    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    // Structure full conversation history for multi-turn conversational capacity
    const chatHistory = messages.map((m) => ({
      role: m.role,
      content: m.content
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: chatHistory
        })
      });

      const data = await response.json();
      
      if (response.ok && data.response) {
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            content: data.response,
            timestamp: new Date()
          }
        ]);
      } else {
        throw new Error(data.error || "Gagal mendapatkan respons.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Gagal terhubung dengan GFX AI Bot.");
      // Graceful fallback response
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: "Maaf Sobat GFX, koneksi satelit AI saya sedang sibuk sebentar. Tapi tenang! Ebook 'Cara Cepat Kaya!' tulisan ArrizalGFX ini dijamin bakal buka pikiranmu tentang peluang bisnis digital. Dapatkan diskon spesial pakai kupon KAYA50 saat checkout sekarang juga ya!",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        
        {/* Chat Widget Window */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-full sm:w-[380px] h-[500px] bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-500">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-black rounded-full" />
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    GFX AI Bot <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                  </h4>
                  <p className="text-[10px] text-white/40 font-mono">Asisten Keuangan Kreatif</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Message Stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3.5 text-sm ${
                    msg.role === "user"
                      ? "bg-yellow-500 text-black font-semibold rounded-br-none shadow"
                      : "bg-white/5 border border-white/10 text-white/90 rounded-bl-none leading-relaxed text-left"
                  }`}>
                    <p className="whitespace-pre-line">{msg.content}</p>
                    <span className={`text-[9px] block text-right mt-1.5 font-mono ${msg.role === "user" ? "text-black/60" : "text-white/30"}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Generating loading simulation */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-none p-4 max-w-[80%] flex items-center gap-3">
                    <div className="flex space-x-1.5">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-xs text-white/40 font-mono">GFX Bot sedang mengetik...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-2 text-rose-400 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies chips */}
            {messages.length < 5 && (
              <div className="px-4 py-2 border-t border-white/10 bg-black/40 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5">
                {quickReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(reply)}
                    className="inline-block px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-white/80 hover:text-white hover:border-yellow-500/40 cursor-pointer transition-all shrink-0"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-white/5 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Tanyakan sesuatu..."
                className="flex-1 px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 text-xs sm:text-sm"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 bg-yellow-500 hover:bg-yellow-400 text-black rounded-xl cursor-pointer transition-colors disabled:opacity-40 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating launcher Button */}
      <motion.button
        id="chat-floating-launcher"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-yellow-500 hover:bg-yellow-400 text-black rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/20 cursor-pointer border border-yellow-500/20 relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat-icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageSquare className="w-6 h-6" />
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-black" />
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
