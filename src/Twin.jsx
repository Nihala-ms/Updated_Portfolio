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
        className="fixed inset-0 z-[80] bg-[#261D17]/30 backdrop-blur-[2px]"
      />

      <motion.section
        role="dialog"
        aria-label="Portfolio Twin chat"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="fixed bottom-4 right-4 z-[90] flex h-[min(680px,calc(100vh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-[#DFD2C2] bg-[#FAF7F2] shadow-2xl shadow-[#261D17]/15 sm:bottom-6 sm:right-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5D7C6] bg-[#E8D8C3] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#6E4E37] p-2.5 text-[#FAF7F2]">
              <Bot size={20} />
            </div>

            <div>
              <h3 className="font-display font-bold text-[#261D17]">
                Portfolio Twin
              </h3>

              <p className="flex items-center gap-1.5 text-xs text-[#6B5A4E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6E4E37]" />
                Ask about my developer profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close assistant"
            className="rounded-lg p-2 text-[#5A4638] transition hover:bg-[#D9C4AA] hover:text-[#261D17]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F2] p-4">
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
                    ? "rounded-br-md bg-[#6E4E37] text-[#FAF7F2]"
                    : "rounded-bl-md border border-[#E5D7C6] bg-[#F3ECE2] text-[#2D221B] shadow-sm"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#E5D7C6] bg-[#F3ECE2] px-4 py-3 text-sm text-[#6E4E37]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#6E4E37]" />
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
                  className="rounded-full border border-[#D4C1AA] bg-[#EFE5D8] px-3 py-2 text-xs text-[#5A402E] transition hover:border-[#6E4E37] hover:bg-[#E8D8C3] disabled:opacity-50"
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
          className="flex gap-2 border-t border-[#E5D7C6] bg-[#F2EAE0] p-3"
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about Nihala..."
            disabled={loading}
            className="min-w-0 flex-1 rounded-xl border border-[#D8C7B4] bg-[#FAF7F2] px-4 py-3 text-sm text-[#261D17] outline-none placeholder:text-[#9A8879] focus:border-[#6E4E37] focus:ring-2 focus:ring-[#6E4E37]/15"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send question"
            className="rounded-xl bg-[#6E4E37] p-3 text-[#FAF7F2] transition hover:bg-[#573D2A] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </form>
      </motion.section>
    </>
  );
}