import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Bot, User, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface AiConciergeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiConcierge: React.FC<AiConciergeProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content:
        'Welcome to DRAQELVON. I am the DRAQELVON Product Concierge. Ask me about our released product—the AI Customer Growth Assistant (ACGA)—or how our expandable product pipeline is structured.'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  if (!isOpen) return null;

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: newMessages.slice(0, -1)
        })
      });

      const data = await res.json();
      if (data.reply) {
        setMessages([...newMessages, { role: 'model', content: data.reply }]);
      } else {
        setMessages([
          ...newMessages,
          { role: 'model', content: 'Unable to complete your request right now. Please try again.' }
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        { role: 'model', content: 'Unable to reach the concierge service. Please try again shortly.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="DRAQELVON AI Product Concierge"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
    >
      <div className="w-full max-w-lg bg-[#090A0C] border-l border-white/15 h-full flex flex-col shadow-2xl relative">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#111216]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#E5C558]/10 border border-[#E5C558]/30 flex items-center justify-center text-[#E5C558]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">DRAQELVON Concierge</div>
              <div className="text-xs text-slate-400">Product &amp; Platform Advisor</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Concierge"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  msg.role === 'user'
                    ? 'bg-[#E5C558] text-[#060607]'
                    : 'bg-white/5 text-[#E5C558] border border-white/10'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Bot className="w-4 h-4" aria-hidden="true" />
                )}
              </div>
              <div
                className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#E5C558] text-[#060607] font-medium'
                    : 'bg-[#111216] border border-white/10 text-slate-200'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 text-[#E5C558] border border-white/10 flex items-center justify-center">
                <Bot className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="p-4 rounded-xl bg-[#111216] border border-white/10 text-slate-400 text-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#E5C558]" aria-hidden="true" />
                <span>Preparing response...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10 bg-[#111216]">
          <form onSubmit={handleSend} className="flex items-center gap-3">
            <label htmlFor="concierge-input" className="sr-only">Message DRAQELVON Concierge</label>
            <input
              id="concierge-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ACGA or upcoming releases..."
              className="flex-1 px-4 py-3 bg-[#060607] border border-white/15 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#E5C558] transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="p-3 bg-gradient-to-r from-[#E5C558] to-[#C9A63B] text-[#060607] rounded-lg hover:brightness-105 transition-all disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
