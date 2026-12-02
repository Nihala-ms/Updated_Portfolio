
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { apiRequest } from "./api";

export default function PortfolioAssistant({
  onClose,
  initialQuestion,
}) {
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
    endRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  useEffect(() => {
    if (initialQuestion && !sentInitial.current) {
      sentInitial.current = true;
      sendMessage(initialQuestion);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendMessage(text = question) {
    const clean = text.trim();

    if (!clean || loading) return;

    setError("");
    setQuestion("");

    setMessages((previous) => [
      ...previous,
      { role: "user", text: clean },
    ]);

    setLoading(true);

    try {
      const data = await apiRequest("/api/portfolio/chat", {
        method: "POST",
        body: JSON.stringify({
          message: clean,
        }),
      });

      if (
        typeof data.reply !== "string" ||
        !data.reply.trim()
      ) {
        throw new Error(
          "The server responded, but no AI reply was received."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply.trim(),
        },
      ]);
    } catch (err) {
      console.error("Portfolio Twin error:", err);

      setError(
        err.message ||
        "Unable to contact the AI assistant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close Portfolio Twin"
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-0"
      />

      <motion.section
        role="dialog"
        aria-label="Portfolio Twin chat"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="fixed bottom-4 right-4 z-[90] flex h-[min(680px,calc(100vh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#120e20] shadow-2xl shadow-black/60 sm:bottom-6 sm:right-6"
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500/20 p-2.5 text-violet-300">
              <Bot size={20} />
            </div>

            <div>
              <h3 className="font-display font-bold">
                Portfolio Twin
              </h3>

              <p className="flex items-center gap-1.5 text-xs text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Ask about my developer profile
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close assistant"
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "rounded-br-md bg-violet-600 text-white"
                    : "rounded-bl-md border border-white/10 bg-white/[.05] text-white/80"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[.05] px-4 py-3 text-sm text-violet-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
              Thinking...
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs leading-5 text-rose-200"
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
                  className="rounded-full border border-violet-400/30 px-3 py-2 text-xs text-violet-200 transition hover:bg-violet-500/10 disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
          )}

          <div ref={endRef} />
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
          className="flex gap-2 border-t border-white/10 p-3"
        >
          <input
            value={question}
            onChange={(event) =>
              setQuestion(event.target.value)
            }
            placeholder="Ask about Nihala..."
            disabled={loading}
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-violet-400"
          />

          <button
            type="submit"
            disabled={loading || !question.trim()}
            aria-label="Send question"
            className="rounded-xl bg-violet-600 p-3 text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </form>
      </motion.section>
    </>
  );
}
