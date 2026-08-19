import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Camera, Sparkles, RefreshCw, Zap, Shield, HelpCircle } from 'lucide-react';

export default function OttoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Click! Sharp focus achieved! 📸 Hi there, I'm **Otto - The Darkroom AI Assistant**! How can I help you empower your high school photography students today?",
      time: 'Just now'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const quickPrompts = [
    "What's included in Beginner Photo 101?",
    "How does $149 pricing compare to textbooks?",
    "What's in the Darkroom & Film Processing guide?",
    "Do you accept High School Purchase Orders?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const apiBase = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
      const url = apiBase.endsWith('/chat') ? apiBase : `${apiBase}/chat`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.slice(-6)
        })
      });

      const data = await response.json();
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: data.reply || "Snap! Sharp focus! Let's get your photo department set up.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: "📸 **Otto here!** Gesundheit curriculums are designed by master photo educators with 150-210 pages of hands-on lessons, editable slide decks, and lifetime department licenses for $39-$149!",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.08, rotate: 3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="relative bg-vintage-filmDark text-white p-3.5 rounded-full shadow-2xl border-2 border-amber-400/80 flex items-center gap-3 group overflow-hidden"
          aria-label="Open Otto AI Darkroom Assistant"
        >
          <div className="absolute inset-0 bg-darkroom-glow opacity-60 pointer-events-none"></div>
          
          <div className="w-10 h-10 rounded-full bg-vintage-card text-vintage-charcoal flex items-center justify-center relative shadow">
            <Camera className="w-5 h-5 text-vintage-red group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-vintage-red rounded-full border border-white animate-pulse"></div>
          </div>
          
          <div className="text-left pr-2 hidden sm:block">
            <p className="text-xs font-serif font-bold text-amber-200 leading-tight">Ask Otto AI</p>
            <p className="text-[10px] font-mono text-vintage-card/70">Darkroom & Curriculum Helper</p>
          </div>

          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vintage-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-vintage-red"></span>
          </span>
        </motion.button>
      )}

      {/* Chat Window Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="bg-white rounded-lg shadow-2xl border-2 border-vintage-charcoal w-full max-w-sm sm:w-96 overflow-hidden flex flex-col h-[520px]"
          >
            {/* Header */}
            <div className="bg-vintage-filmDark text-white p-4 flex items-center justify-between border-b border-black relative">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-vintage-card flex items-center justify-center relative border border-amber-400/60 shadow">
                  <Camera className="w-5 h-5 text-vintage-red" />
                  <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-black"></div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-serif font-bold text-sm text-amber-200">Otto</h3>
                    <span className="bg-vintage-red text-white text-[9px] font-mono px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">
                      AI Darkroom Assistant
                    </span>
                  </div>
                  <p className="text-[10px] font-mono text-vintage-card/70">Powered by Gemini AI • Always Agreeable</p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-vintage-card/70 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Prompts Bar */}
            <div className="bg-vintage-card border-b border-vintage-border p-2 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="text-[11px] font-mono text-vintage-charcoal bg-white hover:bg-amber-100 border border-vintage-border rounded px-2.5 py-1 transition-colors flex-shrink-0 flex items-center gap-1 shadow-xs"
                >
                  <Sparkles className="w-3 h-3 text-vintage-amber" />
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-film-grain bg-vintage-canvas">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-vintage-red text-white rounded-br-none'
                        : 'bg-vintage-card text-vintage-charcoal border border-vintage-border rounded-bl-none font-sans leading-relaxed'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <span
                      className={`text-[9px] font-mono block mt-1 ${
                        msg.sender === 'user' ? 'text-white/70 text-right' : 'text-vintage-charcoal/50 text-left'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-vintage-card border border-vintage-border rounded-lg px-4 py-2.5 text-xs text-vintage-charcoal flex items-center gap-2 font-mono">
                    <RefreshCw className="w-3.5 h-3.5 text-vintage-red animate-spin" />
                    <span>Otto is focusing lens...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-white border-t border-vintage-border flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask Otto about curriculums, pricing, or darkroom safety..."
                className="flex-1 bg-vintage-card border border-vintage-border rounded-md px-3 py-2 text-xs text-vintage-charcoal focus:outline-none focus:border-vintage-red"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2 bg-vintage-red text-white rounded-md hover:bg-red-700 disabled:opacity-50 transition-colors shadow"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
