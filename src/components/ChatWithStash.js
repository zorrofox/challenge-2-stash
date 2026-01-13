"use client";
import { useState } from "react";
import { chatWithStash } from "@/lib/gemini";
import { MessageSquare, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatWithStash({ links }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!query) return;
    const userMsg = { role: "user", text: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery("");
    setIsTyping(true);

    try {
      // Build context from links
      const context = links.map(l => ({ title: l.title, summary: l.summary, insight: l.insight }));
      const response = await chatWithStash(query, context);
      setMessages(prev => [...prev, { role: "ai", text: response }]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="chat-trigger glass btn-primary">
        <MessageSquare size={20} /> Chat with Stash
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="chat-window glass"
          >
            <div className="chat-header">
              <h3>Stash Intelligence</h3>
              <button onClick={() => setIsOpen(false)}><X size={20} /></button>
            </div>
            <div className="chat-messages">
              {messages.length === 0 && (
                <p className="empty-msg">Ask anything about your saved links...</p>
              )}
              {messages.map((msg, i) => (
                <div key={i} className={`message ${msg.role}`}>
                  {msg.text}
                </div>
              ))}
              {isTyping && <div className="message ai typing">Gemini is thinking...</div>}
            </div>
            <div className="chat-input">
              <input
                type="text"
                placeholder="Ask a question..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend}><Send size={18} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .chat-trigger {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          z-index: 1000;
        }
        .chat-window {
          position: fixed;
          bottom: 6rem;
          right: 2rem;
          width: 380px;
          height: 500px;
          display: flex;
          flex-direction: column;
          z-index: 1000;
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        }
        .chat-header {
          padding: 1.25rem;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .chat-header h3 { font-size: 1rem; color: #6366f1; }
        .chat-header button { background: none; border: none; color: #94a3b8; cursor: pointer; }
        .chat-messages {
          flex: 1;
          padding: 1.25rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .empty-msg { text-align: center; color: #94a3b8; font-size: 0.85rem; margin-top: 2rem; }
        .message {
          max-width: 80%;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
        }
        .user { align-self: flex-end; background: var(--primary); color: white; }
        .ai { align-self: flex-start; background: rgba(255,255,255,0.05); color: #f0f0f5; }
        .typing { color: #6366f1; font-style: italic; }
        .chat-input {
          padding: 1rem;
          background: rgba(0,0,0,0.2);
          display: flex;
          gap: 0.75rem;
        }
        .chat-input input {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 0.5rem 1rem;
          color: white;
          outline: none;
        }
        .chat-input button {
          background: var(--primary);
          border: none;
          border-radius: 8px;
          width: 36px;
          height: 36px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
