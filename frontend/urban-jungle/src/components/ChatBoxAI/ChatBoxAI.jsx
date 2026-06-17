import React, { useEffect, useRef, useState } from 'react';
import { Bot, Leaf, MessageCircle, Send, X } from 'lucide-react';
import { askAI } from '../../services/chatService';

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Hi, I am the Urban Jungle assistant. Ask about plant care, product choices, or order support.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg = { role: 'user', text };
    const currentHistory = messages.slice(-8);
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const reply = await askAI({ message: text, history: currentHistory });
      setMessages((prev) => [
        ...prev,
        {
          role: 'ai',
          text: reply || 'I could not find a solid answer yet. Try rephrasing your question for me.',
        },
      ]);
    } catch (error) {
      const errorMessage = error.response?.data?.message
        || 'The AI service is not reachable right now. Check the backend GEMINI_API_KEY and try again.';
      setMessages((prev) => [...prev, { role: 'ai', text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 font-sans sm:right-6">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-full bg-secondary p-4 text-white shadow-lg transition-all hover:bg-[#5a8230]"
          aria-label="Open AI Support"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="flex h-[470px] w-[min(23rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[linear-gradient(135deg,#6A9739,#4e7c27)] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/20 p-1.5">
                <Bot size={18} />
              </div>
              <div>
                <span className="font-bold">AI Support</span>
                <p className="text-xs text-white/75">Plant picks, care tips, and quick answers</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="hover:text-gray-200" aria-label="Close AI Support">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
            <div className="rounded-2xl bg-lime-50 px-4 py-3 text-sm text-secondary">
              <div className="flex items-center gap-2 font-semibold">
                <Leaf size={16} />
                Ask things like:
              </div>
              <p className="mt-1 text-gray-600">"Which plant is best for low light?" or "How often should I water a monstera?"</p>
            </div>

            {messages.map((msg, index) => (
              <div key={`${msg.role}-${index}`} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl p-3 text-sm ${
                  msg.role === 'user'
                    ? 'rounded-br-none bg-secondary text-white'
                    : 'rounded-bl-none border border-gray-200 bg-white text-gray-700 shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-full bg-gray-200 px-3 py-2 text-xs text-gray-500 animate-pulse">
                  AI is writing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-100 bg-white p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSend()}
                placeholder="Ask the AI assistant..."
                className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-secondary"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="rounded-full bg-secondary p-2 text-white hover:bg-[#5a8230] disabled:opacity-50"
                aria-label="Send AI question"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIChatBot;
