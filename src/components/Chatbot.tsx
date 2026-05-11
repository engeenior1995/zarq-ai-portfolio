import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import { askResumeAgent } from '../services/gemini';
import { cn } from '../constants';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: "Hi! I'm Muhammad Zarq Ali. I've built this AI version of myself to help you explore my work and skills. What would you like to know about my experience in AI and Python?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const history = messages.map(m => ({
        role: m.role === 'bot' ? 'model' : 'user',
        parts: [{ text: m.content }]
    }));

    const botResponse = await askResumeAgent(userMsg, history);
    setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="absolute bottom-24 right-0 w-[380px] h-[580px] bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1px]">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                    <span className="text-cyan-400 text-[10px] font-bold tracking-tighter">ZA</span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Zarq Ali</div>
                  <div className="text-[10px] text-cyan-400 font-mono tracking-wider flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                    Online • AI_V3
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
            >
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-3",
                    msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold",
                    msg.role === 'bot' ? "bg-cyan-600" : "bg-slate-800"
                  )}>
                    {msg.role === 'bot' ? 'ZA' : 'ME'}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-white/5 border border-white/10 text-slate-200 rounded-tr-none max-w-[80%]" 
                      : "bg-cyan-500/10 border border-cyan-500/20 text-slate-200 rounded-tl-none max-w-[85%]"
                  )}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-1 p-2 opacity-50">
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about projects, skills, or experience..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-colors pr-16"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                  <button onClick={handleSend} className="w-8 h-8 bg-cyan-500 rounded-xl flex items-center justify-center hover:bg-cyan-400 transition-colors">
                    <Send size={14} className="text-black" />
                  </button>
                </div>
              </div>
              <p className="text-center text-[10px] text-slate-600 mt-4 tracking-widest uppercase italic">
                Stop reading my resume — just talk to it
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 relative rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.3)] overflow-hidden z-[101] border border-white/20 group"
      >
        <motion.div 
          animate={{ 
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          style={{ backgroundSize: '200% auto' }}
          className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 opacity-90 group-hover:opacity-100 transition-opacity"
        />
        <div className="relative z-10 text-white drop-shadow-lg">
          {isOpen ? <X size={28} /> : <Bot size={28} />}
        </div>
        
        {/* Pulse effect */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-2xl bg-cyan-400/20 animate-ping pointer-events-none" />
        )}
      </motion.button>
    </div>
  );
};

export default Chatbot;
