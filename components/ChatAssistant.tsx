
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAssistant } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [useThinking, setUseThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const response = await chatWithAssistant(input, history, useThinking);
      const assistantMsg: ChatMessage = { 
        role: 'model', 
        text: response.text || "I'm sorry, I couldn't process that.",
        sources: response.sources as ChatMessage['sources']
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Assistant connection error.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-28 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-surface-dark w-96 h-[520px] rounded-3xl shadow-2xl border border-white/5 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 origin-bottom-right">
          <div className="p-5 bg-primary text-white flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
              <h3 className="text-sm font-black uppercase tracking-widest">Jessica Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:opacity-70 transition-opacity">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="p-2.5 bg-background-dark/50 border-b border-white/5 flex justify-between items-center">
             <label className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={useThinking} 
                  onChange={(e) => setUseThinking(e.target.checked)}
                  className="rounded bg-background-dark border-white/10 text-primary focus:ring-primary"
                />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Deep Thinking</span>
             </label>
             <span className="text-[9px] font-black text-primary bg-primary/10 px-2 py-0.5 rounded uppercase tracking-widest">LIVE SEARCH</span>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
            {messages.length === 0 && (
              <div className="text-center text-slate-500 py-20 flex flex-col items-center">
                <span className="material-symbols-outlined text-4xl mb-4 opacity-20">forum</span>
                <p className="text-xs font-bold uppercase tracking-widest">Ask Jessica about current AI shifts</p>
              </div>
            )}
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-background-dark border border-white/5 text-slate-200 rounded-bl-none'
                }`}>
                  {m.text}
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/5">
                      <p className="text-[9px] font-black text-slate-500 mb-2 uppercase tracking-widest">VERIFIED SOURCES</p>
                      <div className="flex flex-wrap gap-1.5">
                        {m.sources.map((s, i) => s.web && s.web.uri && (
                          <a key={i} href={s.web.uri} target="_blank" rel="noopener noreferrer" className="text-[9px] bg-white/5 hover:bg-white/10 text-primary px-2 py-1 rounded transition-colors truncate max-w-[140px]">
                            {s.web.title || s.web.uri}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-background-dark border border-white/5 p-4 rounded-2xl rounded-bl-none">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 border-t border-white/5">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask intelligence query..."
                className="flex-1 bg-background-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:ring-2 focus:ring-primary focus:border-transparent placeholder:text-slate-600"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="bg-primary text-white p-3 rounded-xl hover:bg-primary/80 transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white w-14 h-14 rounded-full shadow-[0_15px_30px_rgba(19,91,236,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group border border-white/10"
        >
          <span className="material-symbols-outlined text-3xl transition-transform group-hover:rotate-12">smart_toy</span>
        </button>
      )}
    </div>
  );
};

export default ChatAssistant;
