
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { apiRequest } from "./api";

export default function PortfolioAssistant({ onClose, initialQuestion }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Nihala's Portfolio Twin. Ask me about her skills, projects, education, or internship experience.",
    },
  ]);

  const endRef = useRef(null);
  const sentInitial = useRef(false);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (initialQuestion && !sentInitial.current) {
      sentInitial.current = true;
      sendMessage(initialQuestion);
    }
  }, []);

  async function sendMessage(text = question) {
    const clean = text.trim();
    if (!clean || loading) return;

    setError("");
    setQuestion("");
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setLoading(true);

    try {
      const data = await apiRequest("/api/portfolio/chat", {
        method: "POST",
        body: JSON.stringify({ message: clean }),
      });

      if (typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("The server responded, but no AI reply was received.");
      }

      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.reply.trim() },
      ]);
    } catch (err) {
      console.error("Portfolio Twin error:", err);
      setError(
        err.message || "Unable to contact the AI assistant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close Portfolio Twin"
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-stone-900/30 backdrop-blur-[2px]"
      />

      <motion.section
        role="dialog"
        aria-label="Portfolio Twin chat"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="fixed bottom-4 right-4 z-[90] flex h-[min(680px,calc(100vh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-[#dce6dc] bg-[#fafaf5] shadow-2xl shadow-stone-900/15 sm:bottom-6 sm:right-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e3e9df] bg-[#f2f5ed] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#dce9d9] p-2.5 text-[#356b46]">
              <Bot size={20} />
            </div>

            <div>
              <h3 className="font-display font-bold text-[#243b2b]">
                Portfolio Twin
              </h3>

              <p className="flex items-center gap-1.5 text-xs text-[#718174]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4c9b62]" />
                Ask about my developer profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close assistant"
            className="rounded-lg p-2 text-[#718174] transition hover:bg-[#e5ecdf] hover:text-[#294b35]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-[#fafaf5] p-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                  m.role === "user"
                    ? "rounded-br-md bg-[#477b51] text-white"
                    : "rounded-bl-md border border-[#e3e9df] bg-white text-[#405347] shadow-sm"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#e3e9df] bg-white px-4 py-3 text-sm text-[#477b51]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#60966a]" />
              Thinking...
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
            >
              {error}
              <button
                onClick={() => setError("")}
                className="ml-2 font-bold underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "What are her skills?",
                "Show me projects",
                "Tell me about her experience",
              ].map((item) => (
                <button
                  key={item}
                  disabled={loading}
                  onClick={() => sendMessage(item)}
                  className="rounded-full border border-[#cbdcc9] bg-[#f1f5ed] px-3 py-2 text-xs text-[#477b51] transition hover:border-[#477b51] hover:bg-[#e5eee2] disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex gap-2 border-t border-[#e3e9df] bg-[#f5f6f0] p-3"
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about Nihala..."
            disabled={loading}
            className="min-w-0 flex-1 rounded-xl border border-[#dce5d8] bg-white px-4 py-3 text-sm text-[#354b3b] outline-none placeholder:text-[#9aa89a] focus:border-[#63916a] focus:ring-2 focus:ring-[#63916a]/10"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send question"
            className="rounded-xl bg-[#477b51] p-3 text-white transition hover:bg-[#356b46] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </form>
      </motion.section>
    </>
  );
}
