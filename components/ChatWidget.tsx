import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { streamChatResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Merhaba! Ben AI asistanı. Ömer Faruk Köse\'nin portfolyosu ve projeleri hakkında bana soru sorabilirsiniz.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    let fullResponse = '';
    // Create a placeholder for the assistant's response
    setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

    try {
      const stream = streamChatResponse(userMessage);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => {
          const newHistory = [...prev];
          const lastMsg = newHistory[newHistory.length - 1];
          if (lastMsg.role === 'assistant') {
            lastMsg.content = fullResponse;
          }
          return newHistory;
        });
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: "Bir hata oluştu." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="AI asistanla sohbeti aç"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-raise transition-colors duration-150 ease-in-out hover:bg-brand-hover active:scale-[.98]"
        >
          <MessageSquare size={22} aria-hidden="true" />
        </button>
      )}

      {isOpen && (
        <div className="flex h-[500px] max-h-[calc(100vh-48px)] w-80 flex-col overflow-hidden rounded-xl border border-line bg-white shadow-raise motion-safe:animate-rise sm:w-96">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-line p-4">
            <div>
              <h3 className="text-sm font-semibold text-ink">Portfolyo asistanı</h3>
              <p className="text-[13px] text-muted">Gemini 2.5 Flash ile çalışır</p>
            </div>
            <button 
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Sohbeti kapat"
              className="-mr-2 inline-grid h-11 w-11 place-items-center rounded-lg text-muted transition-colors duration-150 hover:bg-gray-100 hover:text-ink"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-wash p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-2.5 text-[15px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-brand text-white'
                      : 'rounded-bl-sm border border-line bg-white text-ink'
                  }`}
                >
                  {msg.content}
                </div>
            </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-line bg-white p-3">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Bir soru sor..."
                aria-label="Soru"
                className="w-full rounded-lg border border-line-strong bg-white py-3 pl-4 pr-12 text-base text-ink placeholder:text-soft focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Gönder"
                className="absolute right-1 inline-grid h-11 w-11 place-items-center text-brand transition-colors hover:text-brand-hover disabled:opacity-50"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <Send size={20} aria-hidden="true" />}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;